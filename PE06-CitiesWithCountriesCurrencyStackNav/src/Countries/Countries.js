import React from 'react';
import { View, Text, StyleSheet, TouchableWithoutFeedback, ScrollView } from 'react-native';
import CenterMessage from '../components/CenterMessage';
import { colors } from '../theme';

export default class Countries extends React.Component {
  navigate = (item) => {
    this.props.navigation.navigate('Country', { country: item });
  };

  render() {
    const { countries } = this.props;
    return (
      <ScrollView contentContainerStyle={[!countries.length && { flex: 1 }]}>
        <View style={[!countries.length && { justifyContent: 'center', flex: 1 }]}>
          {!countries.length && <CenterMessage message="No saved countries!" />}
          {countries.map((item) => (
            <TouchableWithoutFeedback onPress={() => this.navigate(item)} key={item.id}>
              <View style={styles.countryContainer}>
                <Text style={styles.country}>{item.country}</Text>
                <Text style={styles.currency}>{item.currency}</Text>
              </View>
            </TouchableWithoutFeedback>
          ))}
        </View>
      </ScrollView>
    );
  }
}

// Custom styles for the Countries screen
const styles = StyleSheet.create({
  countryContainer: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 2,
    borderBottomColor: colors.countryAccent,
  },
  country: {
    fontSize: 21,
  },
  currency: {
    color: colors.muted,
    fontSize: 14,
  },
});
