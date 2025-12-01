package com.upg.appweather.controller;

import com.upg.appweather.dto.WeatherResponse;
import com.upg.appweather.service.WeatherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@CrossOrigin
@RestController
@RequestMapping("/weather")
public class Controller {
    @Autowired
    WeatherService weatherService;
    @GetMapping("/{city}")
    public WeatherResponse getWeatherData(@PathVariable("city") String city) {
        return weatherService.getData(city);
    }
}
