import React from "react";
import { Text, View } from 'react-native';

const Cat = ()=>{
    return(
        <View>
            <Text>Iam also Cat!</Text>
        </View>
    );
}

const Cafe = ()=>{
    return(
        <View style={{ backgroundColor: 'white' }}>
            <Text>Welcome</Text>
            <Cat />
            <Cat />
            <Cat />
        </View>
    )
}

export default Cafe;


