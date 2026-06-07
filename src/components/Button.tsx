import { View, Text } from 'react-native'
import type { PropsWithChildren } from 'react';
import React from 'react'

type ButtonProps = PropsWithChildren<{
    children: string;
}>;

export default function Button({ children }: ButtonProps) {
    return (
        <View className='w-full h-fullbg-slate-200 dark:bg-gray-800 rounded'>
            <Text className='text-black dark:text-white text-5xl text-center leading-none'>{children}</Text>
        </View>
    )
}