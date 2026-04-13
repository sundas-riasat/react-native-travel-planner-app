import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48 - 16) / 2; // padding 24 on each side = 48, gap = 16

const destinations = [
    { id: 1, title: 'Emerald Pass', country: 'SWITZERLAND', bg: 'bg-gray-800' },
    { id: 2, title: 'Summit Serenity', country: 'CANADA', bg: 'bg-gray-700' },
    { id: 3, title: 'Alpine Edge', country: 'NEW ZEALAND', bg: 'bg-gray-600' },
    { id: 4, title: 'Nordic Peak', country: 'AUSTRIA', bg: 'bg-gray-500' },
];

export default function Destinations() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 bg-brand-bg">
            <View className="flex-1 px-6">
                {/* Header */}
                <View className="flex-row items-center justify-between mb-8 mt-4">
                    <TouchableOpacity onPress={() => router.back()} className="bg-white w-12 h-12 rounded-full items-center justify-center shadow-sm">
                        <Ionicons name="arrow-back" size={20} color="#1F241A" />
                    </TouchableOpacity>
                    
                    <View className="flex-row space-x-3">
                        <TouchableOpacity className="bg-white w-12 h-12 rounded-full items-center justify-center shadow-sm mr-3">
                            <Ionicons name="menu" size={20} color="#1F241A" />
                        </TouchableOpacity>
                        <TouchableOpacity className="bg-white w-12 h-12 rounded-full items-center justify-center shadow-sm">
                            <Ionicons name="star-outline" size={20} color="#1F241A" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Title */}
                <View className="mb-6">
                    <Text className="font-heading font-bold text-[40px] text-brand-text leading-tight w-[200px]">Select</Text>
                    <Text className="font-heading font-bold text-[40px] text-brand-text leading-tight">destination</Text>
                </View>

                {/* Categories */}
                <View className="flex-row mb-8 space-x-3">
                    <TouchableOpacity className="bg-white px-5 py-3 rounded-full flex-row items-center shadow-sm mr-2">
                        <Ionicons name="walk-outline" size={16} color="#4A5D23" style={{marginRight: 6}} />
                        <Text className="font-body font-semibold text-brand-text">Hiking</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-white px-5 py-3 rounded-full flex-row items-center shadow-sm opacity-60 mr-2">
                        <Ionicons name="boat-outline" size={16} color="#4A5D23" style={{marginRight: 6}} />
                        <Text className="font-body font-semibold text-brand-text">Kayaking</Text>
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-white px-5 py-3 rounded-full flex-row items-center shadow-sm opacity-60">
                        <Ionicons name="bicycle-outline" size={16} color="#4A5D23" style={{marginRight: 6}} />
                        <Text className="font-body font-semibold text-brand-text">Biking</Text>
                    </TouchableOpacity>
                </View>

                {/* Grid */}
                <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
                    <View className="flex-row flex-wrap justify-between">
                        {destinations.map((dest, index) => (
                            <TouchableOpacity 
                                key={dest.id} 
                                className={`rounded-[32px] overflow-hidden shadow-sm mb-4 relative ${dest.bg}`}
                                style={{ width: cardWidth, aspectRatio: 0.8 }}
                                onPress={() => router.push('/hotel')}
                            >
                                <View className="absolute inset-0 bg-black/20" />
                                
                                <View className="absolute top-3 right-3 bg-white/20 p-2.5 rounded-full backdrop-blur-sm">
                                    <Ionicons name="star-outline" size={16} color="white" />
                                </View>

                                <View className="p-4 absolute bottom-0 left-0 right-0">
                                    <View className="flex-row items-center mb-1">
                                        <View className="w-1.5 h-1.5 bg-red-500 rounded-full mr-1.5" />
                                        <Text className="font-body text-[8px] text-white font-bold uppercase tracking-widest">{dest.country}</Text>
                                    </View>
                                    <Text className="font-heading font-semibold text-white text-lg">{dest.title}</Text>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>
            </View>

            {/* Floating Book Now Button */}
            <View className="absolute bottom-10 left-6 right-6">
                <TouchableOpacity className="bg-brand-cta w-full py-5 rounded-full items-center shadow-lg">
                    <Text className="font-heading font-bold text-brand-text text-[17px]">Book Now</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}
