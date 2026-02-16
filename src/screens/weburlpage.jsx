import { Text, View, Image, StyleSheet, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { Dimensions } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import CustomButton from '../utils/CustomButton';

const { width } = Dimensions.get('window');

function weburlpage() {
  const [selectedLine, setSelectedLine] = useState('9090');

  return (
    <View style={weburlstyle.container}>
      <Image
        style={weburlstyle.imglogo}
        source={require('../../assets/logo.png')}
      ></Image>
      <Text style={weburlstyle.banknametext}>
        LIST Softwares Pvt Ltd Sangli
      </Text>
      <Text style={weburlstyle.taglinetext}>
        Making pigmy collections smarter and faster
      </Text>

      <View style={weburlstyle.dropdownContainer}>
        <Picker
          mode="dropdown"
          selectedValue={selectedLine}
          onValueChange={itemValue => setSelectedLine(itemValue)}
          style={weburlstyle.picker}
          dropdownIconColor="#555"
        >
          <Picker.Item label="Line1 – 9090" value="9090" />
          <Picker.Item label="Line2 – 8080" value="8080" />
        </Picker>

        <View style={weburlstyle.underline} />
      </View>

      <CustomButton title="Submit" onPress={() => console.log('Pressed')} />
    </View>
  );
}

export default weburlpage;

const weburlstyle = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center', // horizontal center
  },

  imglogo: {
    width: width * 0.5,
    height: width * 0.5,
  },

  banknametext: {
    marginTop: width * 0.15,
    fontSize: 25,
    fontWeight: 'bold',
  },

  taglinetext: {
    marginTop: width * 0.15,
    fontSize: 17,
  },

  dropdownContainer: {
    width: '85%',
    alignSelf: 'center',
    marginTop: 50,
  },

  picker: {
    width: '100%',
    color: '#1E4E79',
  },

  underline: {
    height: 1,
    backgroundColor: '#aaa',
    marginTop: -15, // keeps line close to picker
  },

  button: {
    width: 150, // width
    height: 40, // height
    borderRadius: 50, // radius
    backgroundColor: '#1E88E5', // background
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 100,
  },

  buttonText: {
    color: '#FFFFFF', // foreground (text color)
    fontSize: 16, // text size
    fontWeight: '600',
  },
});
