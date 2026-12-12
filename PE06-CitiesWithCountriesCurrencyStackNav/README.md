# Input
The user types a country name and its main currency on the AddCountry tab and taps "Add Country". On the Country screen, the user enters a currency name and a short description, then taps "Add Currency". The user also taps tabs, list items and the back arrow to move between screens.

# Process
App.js keeps a `countries` array in its state. `addCountry` adds a new country object with an id and an empty `currencies` list. `addCurrency` finds the selected country by id and appends the new currency. A bottom tab navigator holds four tabs: CitiesNav, AddCity, CountriesNav and AddCountry. The CountriesNav tab contains a native stack navigator with two screens, Countries and Country. Tapping a country calls `navigation.navigate('Country', { country })`, which pushes the detail screen onto the stack.

# Output
The Countries screen lists every saved country with its main currency, or shows "No saved countries!" when the list is empty. The Country screen shows each currency's name and information, and a header with a back arrow returns the user to the list.
