import React, { Component } from "react";
import { Button, Text, View } from "react-native";

class Cat extends Component<{ name: string }, { isHungry: boolean }> {
    // State awal
    state = { isHungry: true };

    render() {
        return (
            <View>
                <Text>
                    I am {this.props.name}, and I am{" "}
                    {this.state.isHungry ? "hungry" : "full"}!
                </Text>
                <Button
                    onPress={() => {
                        this.setState({ isHungry: false }); // ubah state jadi tidak lapar
                    }}
                    disabled={!this.state.isHungry} // tombol disable kalau kenyang
                    title={
                        this.state.isHungry ? "Pour me some milk, please!" : "Thank you!"
                    }
                />
            </View>
        );
    }
}

class Cafe extends Component {
    render() {
        return (
            <View>
                <Cat name="Munkustrap" />
                <Cat name="Spot" />
            </View>
        );
    }
}

export default Cafe;
