# Interactive World Map Services Overview 
(ADAPT NOTES FROM CountryDataService FILE)

## Services

**CountryDataService**
* Description
* Responsibilities

**CountrySelectionService**
* Description
* Responsibilities

**CountryUtilsService**
* Description
* Responsibilities

**TooltipService**
* Description
* Responsibilities

## Sample Data from Data Sources

**World Bank** 
```json
[
  {
    "page": 1,
    "pages": 1,
    "per_page": "50",
    "total": 1
  },
  [
    {
      "id": "CAN",
      "iso2Code": "CA",
      "name": "Canada",
      "region": {
        "id": "NAC",
        "iso2code": "XU",
        "value": "North America"
      },
      "adminregion": {
        "id": "",
        "iso2code": "",
        "value": ""
      },
      "incomeLevel": {
        "id": "HIC",
        "iso2code": "XD",
        "value": "High income"
      },
      "lendingType": {
        "id": "LNX",
        "iso2code": "XX",
        "value": "Not classified"
      },
      "capitalCity": "Ottawa",
      "longitude": "-75.6919",
      "latitude": "45.4215"
    }
  ]
]
```

**Geo Names**
```json
{
  "totalResultsCount": 329841,
  "geonames": [
    {
      "adminCode1": "00",
      "lng": "-113.64258",
      "geonameId": 6251999,
      "toponymName": "Canada",
      "countryId": "6251999",
      "fcl": "A",
      "population": 37058856,
      "countryCode": "CA",
      "name": "Canada",
      "fclName": "country, state, region,...",
      "countryName": "Canada",
      "fcodeName": "independent political entity",
      "adminName1": "",
      "lat": "60.10867",
      "fcode": "PCLI"
    }
  ]
}
```