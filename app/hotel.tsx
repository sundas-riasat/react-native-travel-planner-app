import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

const { height } = Dimensions.get('window');

export default function Hotel() {
    const router = useRouter();

    return (
        <View className="flex-1 bg-brand-bg">
            <ScrollView contentContainerStyle={{ flexGrow: 1 }} bounces={false}>
                {/* Top Image Section */}
                <View className="w-full relative" style={{ height: height * 0.55 }}>
                    <View className="absolute inset-0 bg-gray-400">
                        {/* Placeholder for the beautiful mountain/hotel room image */}
                        <View className="flex-1 bg-gray-800" />
                        <View className="absolute inset-0 bg-black/30" />
                    </View>
                    
                    {/* Header Icons */}
                    <View className="absolute top-12 left-0 right-0 px-6 flex-row justify-between items-center z-10">
                        <TouchableOpacity onPress={() => router.back()} className="w-12 h-12 bg-black/20 rounded-full items-center justify-center backdrop-blur-md border border-white/20">
                            <Ionicons name="arrow-back" size={20} color="white" />
                        </TouchableOpacity>
                        <View className="flex-row space-x-3">
                            <TouchableOpacity className="w-12 h-12 bg-black/20 rounded-full items-center justify-center backdrop-blur-md border border-white/20 mr-3">
                                <Ionicons name="share-outline" size={20} color="white" />
                            </TouchableOpacity>
                            <TouchableOpacity className="w-12 h-12 bg-black/20 rounded-full items-center justify-center backdrop-blur-md border border-white/20">
                                <Ionicons name="pricetag-outline" size={20} color="white" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Image Info Overlay */}
                    <View className="absolute bottom-12 left-6 right-6">
                        <View className="flex-row items-center mb-2">
                            <Ionicons name="home" size={12} color="white" style={{marginRight: 6}} />
                            <Text className="text-white font-body font-semibold text-xs">34m²</Text>
                        </View>
                        <Text className="text-white font-heading font-bold text-4xl mb-1 leading-tight">Lenas</Text>
                        <Text className="text-white font-heading font-bold text-4xl mb-3 leading-tight">Donau Hotel</Text>
                        <TouchableOpacity className="flex-row items-center">
                            <Text className="text-white font-body text-sm underline mr-1">72k Reviews</Text>
                            <Ionicons name="chevron-forward" size={14} color="white" />
                        </TouchableOpacity>
                    </View>

                    {/* Pagination Dots */}
                    <View className="absolute bottom-12 left-0 right-0 flex-row justify-center space-x-1.5">
                        <View className="w-4 h-1.5 bg-white rounded-full mx-1" />
                        <View className="w-1.5 h-1.5 bg-white/50 rounded-full mx-1" />
                        <View className="w-1.5 h-1.5 bg-white/50 rounded-full mx-1" />
                    </View>
                </View>

                {/* Bottom Sheet Section */}
                <View className="flex-1 bg-[#E8F3DE] -mt-[30px] rounded-t-[40px] px-8 pt-10 pb-8 relative">
                    {/* Floating Star Button */}
                    <View className="absolute -top-8 right-10">
                        <TouchableOpacity className="w-16 h-16 bg-brand-text rounded-full items-center justify-center shadow-lg border-4 border-[#E8F3DE]">
                            <Ionicons name="star-outline" size={24} color="white" />
                        </TouchableOpacity>
                    </View>

                    <View className="items-center mb-4">
                        <View className="flex-row items-center mb-2">
                            <Ionicons name="triangle" size={12} color="#4A5D23" style={{marginRight: 6}} />
                            <Text className="font-body text-xs text-[#4A5D23] font-bold tracking-widest uppercase">Tyrolean Alps</Text>
                        </View>
                        <Text className="font-heading font-bold text-3xl text-brand-text">Donau Elegance</Text>
                    </View>

                    {/* Tag Pills */}
                    <View className="flex-row justify-center space-x-3 mb-8 w-full">
                        <View className="bg-white px-4 py-3 rounded-full flex-row items-center shadow-sm mr-2">
                            <Ionicons name="location-outline" size={14} color="#1F241A" style={{marginRight: 6}} />
                            <Text className="font-body font-semibold text-xs text-brand-text">1km to centre</Text>
                        </View>
                        <View className="bg-white px-4 py-3 rounded-full flex-row items-center shadow-sm mr-2">
                            <Ionicons name="people" size={14} color="#1F241A" style={{marginRight: 6}} />
                            <Text className="font-body font-semibold text-xs text-brand-text">2</Text>
                        </View>
                        <View className="bg-white px-4 py-3 rounded-full flex-row items-center shadow-sm">
                            <Ionicons name="calendar-outline" size={14} color="#1F241A" style={{marginRight: 6}} />
                            <Text className="font-body font-semibold text-xs text-brand-text">10 days</Text>
                        </View>
                    </View>

                    {/* Amenities Grid */}
                    <View className="flex-row justify-between mb-10 w-full space-x-3">
                        <View className="flex-1 bg-[#D1E6BE] rounded-[24px] p-4 h-24 justify-between mr-3">
                            <Ionicons name="bed-outline" size={20} color="#1F241A" />
                            <Text className="font-body font-medium text-xs text-brand-text mt-2">1 king bed</Text>
                        </View>
                        <View className="flex-1 bg-[#D1E6BE] rounded-[24px] p-4 h-24 justify-between mr-3">
                            <Ionicons name="wifi" size={20} color="#1F241A" />
                            <Text className="font-body font-medium text-xs text-brand-text mt-2">Free wi-fi</Text>
                        </View>
                        <View className="flex-1 bg-[#D1E6BE] rounded-[24px] p-4 h-24 justify-between">
                            <Ionicons name="tv-outline" size={20} color="#1F241A" />
                            <Text className="font-body font-medium text-xs text-brand-text mt-2">TV</Text>
                        </View>
                    </View>

                    {/* Footer Book Now */}
                    <View className="flex-row items-end justify-between mt-auto">
                        <View>
                            <Text className="font-body text-xs text-gray-600 mb-1">From</Text>
                            <View className="flex-row items-end">
                                <Text className="font-heading font-bold text-[32px] text-brand-text leading-none">$80</Text>
                                <Text className="font-body text-gray-600 text-sm mb-1 ml-1">/night</Text>
                            </View>
                        </View>
                        <TouchableOpacity className="bg-brand-cta w-40 py-5 rounded-full items-center shadow-sm">
                            <Text className="font-heading font-bold text-brand-text text-base">Book Now</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}
