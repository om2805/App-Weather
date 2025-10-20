package com.upg.appweather.service;

import com.upg.appweather.dto.WeatherResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class WeatherService {
    @Value("${weather.api.key}")
    private  String apiKey;
    @Value("${weather.api.url}")
    private  String apiUrl;
    RestTemplate restTemplate = new RestTemplate();

    public WeatherResponse getCurrentWeather(String city){
        String url=apiUrl+"?key="+apiKey+"&q="+city+"&aqi=yes";
        WeatherResponse weatherResponse=restTemplate.getForObject(url, WeatherResponse.class);
        return weatherResponse;
    }
}
