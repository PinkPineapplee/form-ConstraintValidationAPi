//we need a promise to fetch the the api
let countryNames;
//use fetch to get list of countries from an api
async function getAllCountryNames() {
  // Uses the legacy v3.1 endpoint — NO API key required
  const response = await fetch(
  'https://api.restcountries.com/countries/v5?response_fields=names.common',
  { headers: { 'Authorization': 'Bearer rc_live_a9c39159d65444a0acb6ab0eb6e04407' } }
)
  const data = await response.json();
  
   countryNames = data
    .map(country => country.name.common)
    .sort();
    
  console.log("COUNTRY:", countryNames);
  return countryNames;
}



export {getAllCountryNames}