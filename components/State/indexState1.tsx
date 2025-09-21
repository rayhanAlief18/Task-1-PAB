import React, { useState } from "react";
import { Button, Text, View } from "react-native";

const Cat = (props: { name: string }) => {
    // set State untuk menentukan apakah kucing lapar atau tidak
    const [isHungry, setIsHungry] = useState(true);

    return (
        <View>
            <Text>
                I am {props.name}, and I am {isHungry ? "hungry" : "full"}!
            </Text>
            <Button
                onPress={() => {
                    setIsHungry(false); // jika tombol ditekan, ubah state jadi tidak lapar
                }}
                disabled={!isHungry} // tombol disable kalau sudah kenyang
                title={isHungry ? "Pour me some milk, please!" : "Thank you!"}
            />
        </View>
    );
};

const Cafe = () => {
    return (
        <View>
            <Cat name="Munkustrap" />
            <Cat name="Spot" />
        </View>
    );
};

export default Cafe;


