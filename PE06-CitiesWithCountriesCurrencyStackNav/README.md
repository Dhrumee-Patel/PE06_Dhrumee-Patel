# Input
The user types data into two forms. On the AddCountry tab, I enter a country name and its main currency and tap "Add Country." On a country's screen, I can add more currencies with a name and a short note, like whether it is actually used there. Tapping tabs and list items also tells the app where to go.

# Process
Everything is stored in the state of App.js. Each new country gets an id and an empty currency list, and adding a currency finds that country by id and adds it to the list. A bottom tab navigator holds the four tabs, while CountriesNav has its own stack navigator, so tapping a country pushes the Country screen on top.

# Output
The Countries screen lists every saved country with its currency underneath. The Country screen shows each currency and its note, with a back arrow that returns to the list.