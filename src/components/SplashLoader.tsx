import { Image } from "expo-image";
import { useEffect, useRef } from "react";
import { Animated, Easing, View } from "react-native";

import { splashStyles as s } from "@/styles";

interface SplashLoaderProps {
    onFinish: () => void;
    minDuration?: number;
}

const SIKLUS = 1200;

function Dot({ delay }: { delay: number }) {
    const v = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        const loop = Animated.loop(
            Animated.sequence([
                Animated.delay(delay),
                Animated.timing(v, {
                    toValue: 1,
                    duration: 350,
                    easing: Easing.out(Easing.quad),
                    useNativeDriver: true,
                }),
                Animated.timing(v, {
                    toValue: 0,
                    duration: 350,
                    easing: Easing.in(Easing.quad),
                    useNativeDriver: true,
                }),
                Animated.delay(SIKLUS - 700 - delay),
            ]),
        );
        loop.start();
        return () => loop.stop();
    }, [delay, v]);

    return (
        <Animated.View
            style={[
                s.dot,
                {
                    opacity: v.interpolate({ inputRange: [0, 1], outputRange: [0.35, 1] }),
                    transform: [
                        {
                            translateY: v.interpolate({
                                inputRange: [0, 1],
                                outputRange: [0, -10],
                            }),
                        },
                    ],
                },
            ]}
        />
    );
}

export default function SplashLoader({ onFinish, minDuration = 1800 }: SplashLoaderProps) {
    const opacity = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        const t = setTimeout(() => {
            Animated.timing(opacity, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start(({ finished }) => {
                if (finished) onFinish();
            });
        }, minDuration);
        return () => clearTimeout(t);
    }, []);

    return (
        <Animated.View style={[s.container, { opacity }]}>
            <Image source={require("@/assets/images/chibi.png")} style={s.gambar} contentFit="contain" />
            <View style={s.dots}>
                <Dot delay={0} />
                <Dot delay={150} />
                <Dot delay={300} />
            </View>
        </Animated.View>
    );
}
