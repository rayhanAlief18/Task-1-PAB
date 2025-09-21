import React from 'react';
import { Text, View } from 'react-native';

interface CatProps {
    name: string,
}
const Cat = (props: CatProps) => {
    return (
        <View>
            <Text>Hello, I am {props.name}!</Text>
        </View>
    );
};

// Komponen Cafe sebagai parent yang memanggil Cat
const Cafe = () => {
    return (
        <View>
            <Cat name="Maru" />
            <Cat name="Jellylorum" />
            <Cat name="Spot" />
        </View>
    );
};

export default Cafe;
