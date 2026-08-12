# Working with APIs in React JS

## 1. Introduction

This project demonstrates how APIs can be integrated into a React JS application.

A weather application was developed that allows users to enter a city name and retrieve current weather information from a public weather API.

The project demonstrates API requests, JSON responses, React state management, error handling, loading states, and displaying API data in reusable React components.

## 2. Objectives

The main objectives of this project are:

- Understand API integration in React.
- Learn how to make HTTP requests using fetch().
- Understand JSON API responses.
- Display API data in a React application.
- Handle loading states.
- Handle API errors.
- Use React state to store API data.
- Pass API data to child components using props.
- Build a practical real-time weather application.

## 3. API Used

This project uses the Open-Meteo API.

Open-Meteo provides weather forecast data through a JSON-based HTTP API.

The project uses two endpoints:

1. Geocoding API
2. Weather Forecast API

The Geocoding API is used to convert a city name into geographical coordinates.

The Weather Forecast API is then used with those coordinates to retrieve current weather conditions.

## 4. Technologies Used

- React
- JavaScript
- HTML
- CSS
- Vite
- Open-Meteo API
- Visual Studio Code
- Git
- GitHub

## 5. Application Features

The Weather App provides the following features:

- Search weather by city name.
- Display current temperature.
- Display humidity.
- Display wind speed.
- Display precipitation.
- Display the searched city and country.
- Display a loading message while searching.
- Display an error when a city cannot be found.
- Use real API data.

## 6. How API Integration Works

The application performs two API requests.

### Step 1: Search for the City

The user enters a city name.

The application sends the city name to the Geocoding API.

The API returns geographical information including latitude and longitude.

### Step 2: Request Weather Data

The latitude and longitude are then sent to the Weather Forecast API.

The API returns current weather information in JSON format.

### Step 3: Process the Response

The React application converts the response into JavaScript data using:

```jsx
const weatherData = await weatherResponse.json();