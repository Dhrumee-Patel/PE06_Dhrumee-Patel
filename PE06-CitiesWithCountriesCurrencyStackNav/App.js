import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Cities from './src/Cities/Cities';
import City from './src/Cities/City';
import AddCity from './src/AddCity/AddCity';
import Countries from './src/Countries/Countries';
import Country from './src/Countries/Country';
import AddCountry from './src/AddCountry/AddCountry';
import { colors } from './src/theme';

const Tab = createBottomTabNavigator();
const CitiesStack = createNativeStackNavigator();
const CountriesStack = createNativeStackNavigator();

const stackOptions = {
  headerStyle: { backgroundColor: colors.primary },
  headerTintColor: '#fff',
};

function CitiesStackScreen({ cities, addLocation }) {
  return (
    <CitiesStack.Navigator screenOptions={stackOptions}>
      <CitiesStack.Screen name="Cities">
        {(props) => <Cities {...props} cities={cities} />}
      </CitiesStack.Screen>
      <CitiesStack.Screen name="City">
        {(props) => <City {...props} cities={cities} addLocation={addLocation} />}
      </CitiesStack.Screen>
    </CitiesStack.Navigator>
  );
}

function CountriesStackScreen({ countries, addCurrency }) {
  return (
    <CountriesStack.Navigator screenOptions={stackOptions}>
      <CountriesStack.Screen name="Countries">
        {(props) => <Countries {...props} countries={countries} />}
      </CountriesStack.Screen>
      <CountriesStack.Screen name="Country">
        {(props) => <Country {...props} countries={countries} addCurrency={addCurrency} />}
      </CountriesStack.Screen>
    </CountriesStack.Navigator>
  );
}

export default class App extends React.Component {
  state = {
    cities: [],
    countries: [],
  };

  addCity = (city) => {
    this.setState((prev) => ({ cities: [...prev.cities, city] }));
  };

  addLocation = (location, city) => {
    this.setState((prev) => ({
      cities: prev.cities.map((c) =>
        c.id === city.id ? { ...c, locations: [...c.locations, location] } : c
      ),
    }));
  };

  addCountry = (country) => {
    this.setState((prev) => ({ countries: [...prev.countries, country] }));
  };

  addCurrency = (currency, country) => {
    this.setState((prev) => ({
      countries: prev.countries.map((c) =>
        c.id === country.id ? { ...c, currencies: [...c.currencies, currency] } : c
      ),
    }));
  };

  render() {
    return (
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen name="CitiesNav">
            {() => (
              <CitiesStackScreen cities={this.state.cities} addLocation={this.addLocation} />
            )}
          </Tab.Screen>
          <Tab.Screen name="AddCity">
            {(props) => <AddCity {...props} addCity={this.addCity} />}
          </Tab.Screen>
          <Tab.Screen name="CountriesNav">
            {() => (
              <CountriesStackScreen
                countries={this.state.countries}
                addCurrency={this.addCurrency}
              />
            )}
          </Tab.Screen>
          <Tab.Screen name="AddCountry">
            {(props) => <AddCountry {...props} addCountry={this.addCountry} />}
          </Tab.Screen>
        </Tab.Navigator>
      </NavigationContainer>
    );
  }
}
