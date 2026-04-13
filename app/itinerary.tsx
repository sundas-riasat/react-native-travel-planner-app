import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function Itinerary() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-brand-bg">
            <ScrollView contentContainerStyle={{ padding: 24, paddingBottom: 60 }}>
                {/* Header Row */}
                <View className="flex-row items-center justify-between mb-8 mt-4">
                    <TouchableOpacity onPress={() => router.back()} className="bg-white p-4 rounded-full shadow-sm w-12 h-12 items-center justify-center">
                        <Ionicons name="arrow-back" size={20} color="#1F241A" />
                    </TouchableOpacity>
                    
                    <View className="bg-brand-secondary rounded-full flex-row p-1 ml-4 flex-1 justify-between shadow-sm">
                        <TouchableOpacity className="bg-brand-text px-4 py-3 rounded-full flex-1 items-center shadow-md">
                            <Text className="text-white font-body font-medium text-sm">One way</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="px-4 py-3 rounded-full flex-1 items-center">
                            <Text className="text-brand-text font-body font-medium text-sm">Round trip</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Main Flight Card */}
                <View className="bg-[#EAECCD] rounded-[36px] p-6 mb-8 shadow-sm">
                    <View className="flex-row justify-between items-center mb-8 px-2 mt-2">
                        <View>
                            <Text className="font-heading font-bold text-3xl text-brand-text">USA</Text>
                            <Text className="font-body text-gray-600 text-xs mt-1">Chicago</Text>
                        </View>
                        
                        <View className="flex-row items-center flex-1 justify-center px-4">
                            <View className="h-[1px] flex-1 bg-brand-text/30" style={{ borderStyle: 'dashed', borderWidth: 1, borderColor: '#1F241A40', borderRadius: 1 }} />
                            <View className="bg-brand-text p-2 rounded-full mx-2 shadow-sm">
                                <Ionicons name="airplane" size={14} color="white" />
                            </View>
                            <View className="h-[1px] flex-1 bg-brand-text/30" style={{ borderStyle: 'dashed', borderWidth: 1, borderColor: '#1F241A40', borderRadius: 1 }} />
                        </View>

                        <View className="items-end">
                            <Text className="font-heading font-bold text-3xl text-brand-text">SZG</Text>
                            <Text className="font-body text-gray-600 text-xs mt-1">Salzburg</Text>
                        </View>
                    </View>

                    <View className="flex-row justify-between pt-2">
                        <TouchableOpacity className="bg-brand-text px-6 py-4 rounded-[24px] flex-row items-center shadow-md flex-1 mr-3 justify-center">
                            <Text className="text-white font-body font-medium mr-3">Searching</Text>
                            <Ionicons name="sync-circle-outline" size={22} color="white" />
                        </TouchableOpacity>
                        
                        <TouchableOpacity className="bg-white px-6 py-4 rounded-[24px] flex-row items-center shadow-sm">
                            <Text className="text-brand-text font-body font-medium mr-2">Change</Text>
                            <Ionicons name="repeat" size={18} color="#1F241A" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Filters / Dates */}
                <View className="flex-row items-center mb-6">
                    <TouchableOpacity className="bg-white px-5 py-3 rounded-full flex-row items-center shadow-sm mr-4">
                        <Ionicons name="calendar-outline" size={16} color="#1F241A" style={{marginRight: 8}} />
                        <Text className="font-body font-semibold text-brand-text text-sm">Today</Text>
                    </TouchableOpacity>
                    <Text className="font-body font-semibold text-brand-text">February, 2025</Text>
                    <View className="flex-1" />
                    <TouchableOpacity className="bg-white px-4 py-3 rounded-full flex-row items-center shadow-sm">
                        <Ionicons name="people" size={16} color="#1F241A" style={{marginRight: 6}} />
                        <Text className="font-body font-semibold text-brand-text text-sm">8/10</Text>
                    </TouchableOpacity>
                </View>

                <View className="flex-row justify-between mb-10">
                    {['13', '14', '15', '16', '16'].map((day, i) => (
                        <View key={i} className={`items-center justify-center w-[60px] h-[60px] rounded-full ${i === 1 ? 'bg-brand-cta shadow-md' : 'bg-brand-bg border border-[#EAECCD] bg-[#FAF8ED]'}`}>
                            <Text className="font-body text-[11px] text-brand-text/60 mb-0.5">{['S', 'M', 'T', 'W', 'T'][i]}</Text>
                            <Text className={`font-heading font-bold text-[15px] ${i === 1 ? 'text-brand-text' : 'text-brand-text'}`}>{day}</Text>
                        </View>
                    ))}
                </View>

                {/* Results Header */}
                <View className="flex-row justify-between items-center mb-6">
                    <Text className="font-heading font-semibold text-[26px] text-brand-text">14 Tickets found</Text>
                    <TouchableOpacity className="bg-white w-12 h-12 items-center justify-center rounded-full shadow-sm relative">
                        <View className="w-2.5 h-2.5 bg-red-400 rounded-full border-2 border-white absolute top-1 right-1 z-10" />
                        <Ionicons name="options-outline" size={20} color="#1F241A" />
                    </TouchableOpacity>
                </View>

                {/* Ticket Card */}
                <View className="bg-white rounded-[36px] overflow-hidden flex-row shadow-sm h-52">
                    {/* Left Branding Strip */}
                    <View className="w-[60px] bg-brand-cta items-center relative rounded-[36px]">
                        <View className="absolute top-0 bottom-0 left-0 right-0 items-center justify-center">
                            <Text className="transform -rotate-90 text-brand-text font-body opacity-60 tracking-[4px] text-xs w-[200px] text-center mb-8">
                                AIRLINES
                            </Text>
                        </View>
                        <View className="absolute bottom-6 w-8 h-8 bg-brand-text rounded-full items-center justify-center">
                            <Ionicons name="airplane" size={16} color="white" style={{transform: [{rotate: '-45deg'}]}} />
                        </View>
                    </View>
                    
                    <View className="flex-1 p-6 justify-between ml-2">
                        <View className="flex-row justify-between items-center">
                            <View>
                                <Text className="font-heading font-bold text-2xl text-brand-text">USA</Text>
                                <Text className="font-body text-gray-500 text-[11px] mt-0.5">Chicago</Text>
                            </View>
                            <Ionicons name="airplane" size={20} color="#1F241A" />
                            <View className="items-end">
                                <Text className="font-heading font-bold text-2xl text-brand-text">SZG</Text>
                                <Text className="font-body text-gray-500 text-[11px] mt-0.5">Salzburg</Text>
                            </View>
                        </View>
                        
                        <View className="flex-row justify-between mt-4">
                            <View>
                                <Text className="font-heading font-bold text-[15px] text-brand-text">4:30pm</Text>
                                <Text className="font-body text-gray-500 text-[11px] mt-0.5">Sun, 2 Feb</Text>
                            </View>
                            <View className="items-end">
                                <Text className="font-heading font-bold text-[15px] text-brand-text">2:30am</Text>
                                <Text className="font-body text-gray-500 text-[11px] mt-0.5">Mon, 2 Feb</Text>
                            </View>
                        </View>

                        <View className="flex-row bg-[#FAF8ED] rounded-2xl p-4 mt-5">
                            <View className="flex-1">
                                <Text className="font-body text-[10px] text-gray-500 mb-0.5">Seats</Text>
                                <Text className="font-heading font-semibold text-[13px] text-brand-text">18B, 19A</Text>
                            </View>
                            <View className="w-[1px] bg-brand-cta/30 mx-3" />
                            <View className="flex-1">
                                <Text className="font-body text-[10px] text-gray-500 mb-0.5">Terminal</Text>
                                <Text className="font-heading font-semibold text-[13px] text-brand-text">Y4</Text>
                            </View>
                            <View className="w-[1px] bg-brand-cta/30 mx-3" />
                            <View className="flex-1 items-end">
                                <Text className="font-body text-[10px] text-gray-500 mb-0.5">Gate</Text>
                                <Text className="font-heading font-semibold text-[13px] text-brand-text">8</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
