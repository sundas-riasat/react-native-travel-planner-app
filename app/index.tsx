import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator, Image, Modal, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { OpenAIService } from '../services/OpenAIService';

export default function Home() {
    const router = useRouter();
    const [prompt, setPrompt] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const [placeholderIndex, setPlaceholderIndex] = useState(0);
    
    // Audio & API specific state
    const [recording, setRecording] = useState<Audio.Recording | null>(null);
    const [isRecording, setIsRecording] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isTranscribing, setIsTranscribing] = useState(false);

    // Modals & Storage
    const [isMenuVisible, setIsMenuVisible] = useState(false);
    const [isProfileVisible, setIsProfileVisible] = useState(false);
    const [history, setHistory] = useState<any[]>([]);
    const [filterActive, setFilterActive] = useState(false);

    const placeholders = [
        "Plan a 3-day quiet retreat to Kyoto...",
        "A week of hiking in the Swiss Alps...",
        "Weekend getaway in New York City...",
        "Relaxing beach vacation in Bali..."
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setPlaceholderIndex((prev) => (prev + 1) % placeholders.length);
        }, 4000);
        loadHistory();
        return () => clearInterval(interval);
    }, []);

    const loadHistory = async () => {
        try {
            const val = await AsyncStorage.getItem('itineraryHistory');
            if (val) setHistory(JSON.parse(val));
        } catch (e) {}
    };

    async function toggleRecording() {
        if (isRecording) {
            await stopRecording();
        } else {
            await startRecording();
        }
    }

    async function startRecording() {
        try {
            setIsRecording(true);
            await Audio.requestPermissionsAsync();
            await Audio.setAudioModeAsync({ allowsRecordingIOS: true, playsInSilentModeIOS: true });
            const { recording } = await Audio.Recording.createAsync(Audio.RecordingOptionsPresets.HIGH_QUALITY);
            setRecording(recording);
        } catch (err) {
            console.error('Failed to start recording', err);
            setIsRecording(false);
        }
    }

    async function stopRecording() {
        if (!recording) return;
        setIsRecording(false);
        setIsTranscribing(true);
        try {
            await recording.stopAndUnloadAsync();
            const uri = recording.getURI();
            if (uri) {
                const transcribedText = await OpenAIService.transcribeAudio(uri, "audio/m4a");
                setPrompt(prev => prev.trim() + (prev ? " " : "") + transcribedText.trim());
            }
        } catch (err) {
            console.error('Failed to stop/transcribe', err);
        } finally {
            setRecording(null);
            setIsTranscribing(false);
        }
    }

    const handleLaunch = async (overridePrompt?: string) => {
        const textToUse = overridePrompt || prompt;
        if (!textToUse.trim()) return;
        
        setIsLoading(true);
        try {
            const itinerary = await OpenAIService.generateItinerary(textToUse);
            
            // Save to history
            const newHistoryItem = {
                id: Date.now().toString(),
                prompt: textToUse,
                date: new Date().toLocaleDateString(),
                destination: itinerary.destinationInfo.name,
                data: itinerary
            };
            const updatedHistory = [newHistoryItem, ...history];
            setHistory(updatedHistory);
            await AsyncStorage.setItem('itineraryHistory', JSON.stringify(updatedHistory));

            router.push({ pathname: "/results", params: { id: newHistoryItem.id, data: JSON.stringify(itinerary) } });
        } catch(err) {
            alert("Failed to generate itinerary. Please try again.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleRunInspiration = (dest: string) => {
        const str = `Plan an exciting trip to ${dest}.`;
        setPrompt(str);
        handleLaunch(str);
    };

    const loadHistoryItem = (item: any) => {
        setIsMenuVisible(false);
        router.push({ pathname: "/results", params: { id: item.id, data: JSON.stringify(item.data) } });
    };

    return (
        <SafeAreaView className="flex-1 bg-brand-bg">
            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
                <ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, paddingBottom: 60 }}>
                    <View className="mt-8 mb-8 flex-row items-center justify-between">
                        <TouchableOpacity onPress={() => setIsMenuVisible(true)} className="bg-brand-card p-3 rounded-full flex-row items-center overflow-hidden shadow-sm">
                            <Ionicons name="menu" size={24} color="#1F241A" />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setIsProfileVisible(true)} className="bg-brand-card p-3 rounded-full flex-row items-center overflow-hidden shadow-sm">
                            <Ionicons name="person-circle-outline" size={24} color="#1F241A" />
                        </TouchableOpacity>
                    </View>

                    <Text className="font-serif text-5xl text-brand-text mb-2 leading-tight">
                        Wander<Text className="text-brand-cta font-serif font-bold">Glide</Text>
                    </Text>
                    <Text className="font-body text-base text-gray-500 mb-10">
                        Describe your dream trip. We'll handle the rest.
                    </Text>

                    <View className={`bg-brand-card rounded-[36px] p-6 shadow-lg border ${isFocused ? 'border-brand-cta' : 'border-transparent'}`} style={{ elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10 }}>
                        <TextInput
                            className="font-body text-lg text-brand-text min-h-[140px]"
                            placeholder={placeholders[placeholderIndex]}
                            placeholderTextColor="#A0AEC0"
                            multiline
                            value={prompt}
                            onChangeText={setPrompt}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            style={{ textAlignVertical: 'top' }}
                        />
                        {isTranscribing && (
                            <Text className="font-body text-sm text-brand-cta mt-2 animate-pulse">Transcribing your voice...</Text>
                        )}

                        <View className="flex-row justify-between items-center mt-4 pt-4 border-t border-gray-100">
                            <TouchableOpacity onPress={toggleRecording} className={`${isRecording ? 'bg-red-100' : 'bg-brand-secondary'} p-3 rounded-full flex-row items-center`}>
                                {isRecording && <View className="w-2 h-2 bg-red-500 rounded-full mr-2 animate-pulse" />}
                                <Ionicons name="mic" size={24} color={isRecording ? "#EF4444" : "#1F241A"} />
                            </TouchableOpacity>

                            <TouchableOpacity 
                                onPress={() => handleLaunch()}
                                disabled={isLoading || isTranscribing}
                                className={`px-8 py-4 rounded-full flex-row items-center ${prompt ? 'bg-brand-cta' : 'bg-gray-200'}`}
                            >
                                {isLoading ? (
                                    <ActivityIndicator color="white" />
                                ) : (
                                    <>
                                        <Text className={`font-heading font-semibold text-base mr-2 ${prompt ? 'text-white' : 'text-gray-400'}`}>Launch</Text>
                                        <Ionicons name="airplane" size={20} color={prompt ? 'white' : '#A0AEC0'} />
                                    </>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>

                    <View className="mt-12 flex-row justify-between items-center mb-6">
                        <Text className="font-heading font-semibold text-2xl text-brand-text">Inspirations</Text>
                        <TouchableOpacity onPress={() => setFilterActive(!filterActive)} className={`p-2 rounded-full ${filterActive ? 'bg-brand-cta' : 'bg-white'}`}>
                            <Ionicons name="options-outline" size={20} color={filterActive ? "white" : "#1F241A"} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
                        {['Kyoto', 'Paris', 'Barcelona'].map((dest, i) => (
                            <TouchableOpacity key={i} onPress={() => handleRunInspiration(dest)} className="w-[180px] bg-white rounded-[30px] overflow-hidden shadow-sm mr-4" style={{ aspectRatio: 0.75 }}>
                                <Image source={{uri: `https://loremflickr.com/400/500/${dest.toLowerCase()}`}} className="absolute w-full h-full" style={{ resizeMode: 'cover' }} />
                                <View className="absolute inset-0 bg-black/40" />
                                <View className="p-4 absolute bottom-0 left-0 right-0">
                                    <Text className="font-body text-[10px] text-brand-cta font-bold uppercase tracking-wider mb-1">TRIP TO</Text>
                                    <Text className="font-heading font-semibold text-white text-lg">{dest}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </ScrollView>

                {/* Menu History Modal */}
                <Modal visible={isMenuVisible} animationType="slide" presentationStyle="formSheet" onRequestClose={() => setIsMenuVisible(false)}>
                    <SafeAreaView className="flex-1 bg-brand-bg">
                        <View className="p-6 flex-row justify-between items-center bg-white border-b border-gray-100">
                            <Text className="font-heading text-2xl">My Itineraries</Text>
                            <TouchableOpacity onPress={() => setIsMenuVisible(false)} className="p-2 bg-gray-100 rounded-full">
                                <Ionicons name="close" size={24} color="black" />
                            </TouchableOpacity>
                        </View>
                        <FlatList
                            data={history}
                            keyExtractor={(item) => item.id}
                            contentContainerStyle={{ padding: 24 }}
                            ListEmptyComponent={<Text className="font-body text-gray-400 text-center mt-10">No past itineraries found.</Text>}
                            renderItem={({item}) => (
                                <TouchableOpacity onPress={() => loadHistoryItem(item)} className="bg-white p-5 rounded-[24px] mb-4 shadow-sm border border-gray-100 flex-row items-center">
                                    <View className="bg-brand-secondary p-3 rounded-full mr-4">
                                        <Ionicons name="time-outline" size={20} color="#1F241A" />
                                    </View>
                                    <View className="flex-1">
                                        <Text className="font-heading font-bold text-lg">{item.destination}</Text>
                                        <Text className="font-body text-xs text-gray-500">{item.date} • {item.prompt.substring(0, 40)}...</Text>
                                    </View>
                                    <Ionicons name="chevron-forward" size={20} color="#A0AEC0" />
                                </TouchableOpacity>
                            )}
                        />
                    </SafeAreaView>
                </Modal>

                {/* Profile Modal */}
                <Modal visible={isProfileVisible} animationType="fade" transparent={true} onRequestClose={() => setIsProfileVisible(false)}>
                    <View className="flex-1 bg-black/50 justify-end">
                        <View className="bg-white p-8 rounded-t-[40px] items-center">
                            <TouchableOpacity onPress={() => setIsProfileVisible(false)} className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full">
                                <Ionicons name="close" size={20} color="black" />
                            </TouchableOpacity>
                            <View className="bg-brand-bg w-24 h-24 rounded-full items-center justify-center mb-4">
                                <Ionicons name="person" size={40} color="#1F241A" />
                            </View>
                            <Text className="font-heading text-3xl font-bold mb-1">Explorer</Text>
                            <Text className="font-body text-gray-500 mb-8">Traveler Level 1</Text>
                            
                            <View className="flex-row justify-around w-full mb-8">
                                <View className="items-center">
                                    <Text className="font-heading font-bold text-2xl">{history.length}</Text>
                                    <Text className="font-body text-xs text-gray-400">Trips</Text>
                                </View>
                                <View className="items-center">
                                    <Text className="font-heading font-bold text-2xl">0</Text>
                                    <Text className="font-body text-xs text-gray-400">Reviews</Text>
                                </View>
                            </View>
                            <TouchableOpacity onPress={() => setIsProfileVisible(false)} className="bg-brand-cta w-full py-4 rounded-full items-center">
                                <Text className="font-heading text-white font-bold text-lg">Close</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </Modal>

            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
