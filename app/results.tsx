import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Linking, Image, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Event = { timeBlock: string, locationName: string, description: string, estimatedCostLevel: string, geoCoordinates?: string };
type Day = { dayNumber: number, dateLabel: string, events: Event[] };
type Itinerary = { destinationInfo: { name: string, country: string, overallBudget: string }, days: Day[] };

export default function Results() {
    const router = useRouter();
    const params = useLocalSearchParams();
    
    const [localData, setLocalData] = useState<Itinerary | null>(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        if (params.data) {
            try {
                setLocalData(JSON.parse(params.data as string));
            } catch (e) { console.error(e) }
        }
    }, [params.data]);

    if (!localData) {
        return (
            <SafeAreaView className="flex-1 bg-brand-bg justify-center items-center">
                <Text className="font-heading text-lg">Loading itinerary data...</Text>
                <TouchableOpacity onPress={() => router.back()} className="mt-4 p-4 bg-brand-cta rounded-full">
                    <Text className="text-white font-bold">Go Back</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    const saveEdits = async () => {
        setIsEditing(false);
        if (!params.id) return;
        try {
            const val = await AsyncStorage.getItem('itineraryHistory');
            if (val) {
                const history = JSON.parse(val);
                const index = history.findIndex((h: any) => h.id === params.id);
                if (index > -1) {
                    history[index].data = localData;
                    history[index].destination = localData.destinationInfo.name;
                    await AsyncStorage.setItem('itineraryHistory', JSON.stringify(history));
                }
            }
        } catch(e) { console.error(e) }
    };

    const handleExportPDF = async () => {
        try {
            const html = `
            <html>
                <head>
                    <style>
                        body { font-family: 'Helvetica Neue', Helvetica, sans-serif; padding: 40px; color: #1F241A; line-height: 1.6; }
                        h1 { font-size: 40px; margin-bottom: 5px; color: #000; }
                        .subtitle { color: #888; font-weight: bold; text-transform: uppercase; font-size: 14px; letter-spacing: 2px; }
                        .badge { border: 1px solid #CCC; padding: 6px 12px; border-radius: 20px; display: inline-block; font-size: 11px; font-weight: bold; text-transform: uppercase; margin-right: 8px;}
                        .day { margin-top: 50px; border-bottom: 2px solid #EEE; padding-bottom: 20px; }
                        .event { margin-top: 24px; padding: 24px; border-radius: 16px; background: #FAFAFA; border: 1px solid #EAEAEA; }
                        h3 { font-size: 22px; margin-top: 0; margin-bottom: 12px; }
                        p { font-size: 14px; color: #555; }
                    </style>
                </head>
                <body>
                    <div class="subtitle">${localData.destinationInfo.country}</div>
                    <h1>${localData.destinationInfo.name}</h1>
                    <div class="badge">BUDGET: ${localData.destinationInfo.overallBudget || 'Not Estimated'}</div>
                    
                    ${localData.days.map((day: any) => `
                        <div class="day">
                            <h2 style="margin-bottom: 5px;">Day ${day.dayNumber}</h2>
                            <div style="color:#888;">${day.dateLabel}</div>
                            ${day.events.map((evt: any) => `
                                <div class="event">
                                    <div style="margin-bottom: 12px;">
                                        <span class="badge">${evt.timeBlock}</span>
                                        <span class="badge" style="background:#FFF;">Cost: ${evt.estimatedCostLevel || 'Free'}</span>
                                    </div>
                                    <h3>${evt.locationName}</h3>
                                    <p>${evt.description}</p>
                                </div>
                            `).join('')}
                        </div>
                    `).join('')}
                </body>
            </html>
            `;
            const { uri } = await Print.printToFileAsync({ html });
            await Sharing.shareAsync(uri);
        } catch (e) {
            console.error("PDF Export error", e);
        }
    };

    const handleOpenMap = (query: string) => {
        Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`);
    };

    const updateEvent = (dIdx: number, eIdx: number, field: string, value: string) => {
        const newData = { ...localData };
        newData.days[dIdx].events[eIdx] = { ...newData.days[dIdx].events[eIdx], [field]: value };
        setLocalData(newData);
    };

    return (
        <SafeAreaView className="flex-1 bg-brand-bg">
            <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 60 }}>
                {/* Header Row */}
                <View className="flex-row items-center justify-between mb-8 mt-4">
                    <TouchableOpacity onPress={() => router.back()} className="bg-white p-4 rounded-full shadow-sm w-12 h-12 items-center justify-center">
                        <Ionicons name="arrow-back" size={20} color="#1F241A" />
                    </TouchableOpacity>
                    
                    <View className="flex-row">
                        {isEditing ? (
                            <TouchableOpacity onPress={saveEdits} className="bg-brand-cta p-3 px-6 rounded-full shadow-sm mr-2 flex-row items-center">
                                <Ionicons name="save-outline" size={16} color="white" style={{marginRight: 6}}/>
                                <Text className="font-body font-bold text-white">Save Trip</Text>
                            </TouchableOpacity>
                        ) : (
                            <TouchableOpacity onPress={() => setIsEditing(true)} className="bg-white p-3 px-6 rounded-full shadow-sm border border-gray-200 mr-2 flex-row items-center">
                                <Ionicons name="pencil" size={16} color="#1F241A" style={{marginRight: 6}}/>
                                <Text className="font-body font-bold text-brand-text">Edit</Text>
                            </TouchableOpacity>
                        )}
                        <View className="bg-white rounded-full flex-row px-4 py-3 items-center shadow-sm">
                            <Ionicons name="wallet-outline" size={16} color="#1F241A" style={{marginRight: 6}} />
                            {isEditing ? (
                                <TextInput 
                                    className="font-body font-semibold text-brand-text min-w-[80px]"
                                    value={localData.destinationInfo.overallBudget}
                                    onChangeText={(t) => setLocalData({...localData, destinationInfo: {...localData.destinationInfo, overallBudget: t}})}
                                />
                            ) : (
                                <Text className="font-body font-semibold text-brand-text">{localData.destinationInfo.overallBudget || '$$$'}</Text>
                            )}
                        </View>
                    </View>
                </View>

                {/* Main Destination Info */}
                <View className="mb-8">
                    {isEditing ? (
                        <>
                            <TextInput 
                                className="font-body text-xs text-brand-cta font-bold uppercase tracking-widest mb-1 border-b border-gray-300 pb-1"
                                value={localData.destinationInfo.country}
                                onChangeText={(t) => setLocalData({...localData, destinationInfo: {...localData.destinationInfo, country: t}})}
                            />
                            <TextInput 
                                className="font-heading font-bold text-[40px] text-brand-text leading-none border-b border-gray-300 pb-2 mt-2"
                                value={localData.destinationInfo.name}
                                onChangeText={(t) => setLocalData({...localData, destinationInfo: {...localData.destinationInfo, name: t}})}
                            />
                        </>
                    ) : (
                        <>
                            <Text className="font-body text-xs text-brand-cta font-bold uppercase tracking-widest mb-1">{localData.destinationInfo.country}</Text>
                            <Text className="font-heading font-bold text-[40px] text-brand-text leading-none">{localData.destinationInfo.name}</Text>
                        </>
                    )}
                </View>

                {/* Interactive Options */}
                <View className="flex-row items-center mb-8">
                    <TouchableOpacity onPress={() => handleOpenMap(`${localData.destinationInfo.name}, ${localData.destinationInfo.country}`)} className="bg-brand-cta px-6 py-4 rounded-[24px] flex-row items-center shadow-md mr-3">
                        <Ionicons name="map-outline" size={20} color="white" style={{marginRight: 8}} />
                        <Text className="text-white font-body font-semibold">View on Map</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleExportPDF} className="bg-white p-4 rounded-[24px] shadow-sm flex-1 items-center justify-center flex-row border border-gray-200">
                        <Text className="text-brand-text font-body font-semibold mr-2">Export PDF</Text>
                        <Ionicons name="document-text-outline" size={18} color="#1F241A" />
                    </TouchableOpacity>
                </View>

                {/* Days Iteration */}
                <View>
                    {localData.days.map((day, dIdx) => (
                        <View key={dIdx} className="mb-10">
                            {/* Day Header */}
                            <View className="flex-row items-end mb-4 px-2">
                                <Text className="font-heading font-bold text-2xl text-brand-text mr-3">Day {day.dayNumber}</Text>
                                {isEditing ? (
                                    <TextInput 
                                        className="font-body text-brand-text/60 mb-1 border-b border-gray-300 min-w-[150px]"
                                        value={day.dateLabel}
                                        onChangeText={(t) => {
                                            const n = {...localData};
                                            n.days[dIdx].dateLabel = t;
                                            setLocalData(n);
                                        }}
                                    />
                                ) : (
                                    <Text className="font-body text-brand-text/60 mb-1">{day.dateLabel}</Text>
                                )}
                            </View>

                            {/* Events per Day */}
                            <View className="bg-white rounded-[32px] p-2 shadow-sm border border-gray-100">
                                {day.events.map((evt, eIdx) => {
                                    // Soft borders
                                    const bgColor = evt.timeBlock.toLowerCase().includes('morning') ? 'bg-[#FEF0CB] border-[#FDE093]' : 
                                                    evt.timeBlock.toLowerCase().includes('afternoon') ? 'bg-[#EAECCD] border-[#BACB3B]' : 
                                                    evt.timeBlock.toLowerCase().includes('evening') ? 'bg-[#E2E8F0] border-[#94A3B8]' : 'bg-gray-100 border-gray-200';
                                    
                                    return (
                                        <View key={eIdx} className={`p-4 rounded-[24px] mb-2 border ${bgColor} flex-row`}>
                                            <View className="flex-1 pr-3">
                                                <View className="flex-row justify-between items-center mb-3">
                                                    <View className="bg-white/60 self-start px-3 py-1 rounded-full border border-white/40">
                                                        {isEditing ? (
                                                            <TextInput value={evt.timeBlock} onChangeText={t => updateEvent(dIdx, eIdx, 'timeBlock', t)} className="font-body text-[10px] uppercase font-bold text-brand-text/70" />
                                                        ) : (
                                                            <Text className="font-body text-[10px] uppercase font-bold text-brand-text/70">{evt.timeBlock}</Text>
                                                        )}
                                                    </View>
                                                    {isEditing ? (
                                                        <TextInput value={evt.estimatedCostLevel} onChangeText={t => updateEvent(dIdx, eIdx, 'estimatedCostLevel', t)} className="font-body text-xs font-bold text-gray-500 border-b border-gray-400" />
                                                    ) : (
                                                        <Text className="font-body text-xs font-bold text-gray-500">{evt.estimatedCostLevel || 'Free'}</Text>
                                                    )}
                                                </View>
                                                
                                                {isEditing ? (
                                                    <TextInput multiline value={evt.locationName} onChangeText={t => updateEvent(dIdx, eIdx, 'locationName', t)} className="font-heading font-bold text-[18px] text-brand-text leading-tight mb-2 border-b border-gray-400 pb-1" />
                                                ) : (
                                                    <Text className="font-heading font-bold text-[18px] text-brand-text leading-tight mb-2">{evt.locationName}</Text>
                                                )}

                                                {isEditing ? (
                                                    <TextInput multiline value={evt.description} onChangeText={t => updateEvent(dIdx, eIdx, 'description', t)} className="font-body text-[13px] text-gray-700 leading-relaxed mb-4 border-b border-gray-400 pb-1" />
                                                ) : (
                                                    <Text className="font-body text-[13px] text-gray-700 leading-relaxed mb-4">{evt.description}</Text>
                                                )}

                                                {!isEditing && (
                                                    <TouchableOpacity onPress={() => handleOpenMap(evt.geoCoordinates || evt.locationName)} className="bg-white/80 self-start px-4 py-2 rounded-full border border-white flex-row items-center shadow-sm">
                                                        <Ionicons name="navigate-outline" size={14} color="#1F241A" style={{marginRight: 4}} />
                                                        <Text className="font-body text-[11px] font-bold">Directions</Text>
                                                    </TouchableOpacity>
                                                )}
                                            </View>
                                            
                                            <View className="justify-center items-center w-[100px]">
                                                <Image 
                                                    source={{uri: `https://loremflickr.com/400/400/${encodeURIComponent(evt.locationName.replace(/\s+/g, ''))}`}} 
                                                    className="w-[100px] h-[100px] rounded-[20px] bg-white border border-black/5" 
                                                />
                                            </View>
                                        </View>
                                    );
                                })}
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
