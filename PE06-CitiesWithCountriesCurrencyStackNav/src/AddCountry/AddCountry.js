import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { colors } from '../theme';

export default class AddCountry extends React.Component {
  state = {
    country: '',
    currency: '',
  };

  onChangeText = (key, value) => {
    this.setState({ [key]: value });
  };

  submit = () => {
    if (this.state.country === '' || this.state.currency === '') {
      alert('Please enter a country and its currency');
      return;
    }
    const country = {
      id: String(Date.now()),
      country: this.state.country,
      currency: this.state.currency,
      currencies: [],
    };
    this.props.addCountry(country);
    this.setState({ country: '', currency: '' }, () => {
      this.props.navigation.navigate('CountriesNav', { screen: 'Countries' });
    });
  };

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.heading}>Countries</Text>
        <TextInput
          placeholder="Country name"
          onChangeText={(val) => this.onChangeText('country', val)}
          style={styles.input}
          value={this.state.country}
        />
        <TextInput
          placeholder="Currency"
          onChangeText={(val) => this.onChangeText('currency', val)}
          style={styles.input}
          value={this.state.currency}
        />
        <TouchableOpacity onPress={this.submit}>
          <View style={styles.button}>
            <Text style={styles.buttonText}>Add Country</Text>
          </View>
        </TouchableOpacity>
      </View>
    );
  }
}

// Custom styles for the AddCountry screen
const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.primary,
    flex: 1,
    justifyContent: 'center',
  },
  heading: {
    color: colors.white,
    fontSize: 42,
    marginBottom: 14,
    alignSelf: 'center',
  },
  input: {
    marginHorizontal: 10,
    marginVertical: 8,
    backgroundColor: colors.white,
    paddingHorizontal: 8,
    height: 52,
    fontSize: 16,
  },
  button: {
    height: 52,
    backgroundColor: colors.button,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
  },
});
