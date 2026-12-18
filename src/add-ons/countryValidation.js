//we need a promise to fetch the the api
//use fetch to get list of countries from an api
 const countryList = fetch(
  'https://api.restcountries.com/countries/v5?response_fields=names.common',
  { headers: { 'Authorization': 'Bearer rc_live_a9c39159d65444a0acb6ab0eb6e04407' } }
)
  .then(function (response) { return response.json(); })
  .then(function (data) { console.log(data); });

  console.log(countryList);

export {countryList}