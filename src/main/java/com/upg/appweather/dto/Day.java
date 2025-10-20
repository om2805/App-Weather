package com.upg.appweather.dto;

public class Day {
    private double maxtemp_c;
    private double mintemp_c;
    private double avgtemp_c;
    private double daily_chance_of_rain;
    private Condition condition;

    public double getMaxtemp_c() {
        return maxtemp_c;
    }
    public void setMaxtemp_c(double maxtemp_c) {
        this.maxtemp_c = maxtemp_c;
    }
    public double getMintemp_c() {
        return mintemp_c;
    }
    public void setMintemp_c(double mintemp_c) {
        this.mintemp_c = mintemp_c;
    }
    public double getAvgtemp_c() {
        return avgtemp_c;
    }
    public void setAvgtemp_c(double avgtemp_c) {
        this.avgtemp_c = avgtemp_c;
    }
    public double getDaily_chance_of_rain() {
        return daily_chance_of_rain;
    }
    public void setDaily_chance_of_rain(double daily_chance_of_rain) {
        this.daily_chance_of_rain = daily_chance_of_rain;
    }
    public Condition getCondition() {
        return condition;
    }
    public void setCondition(Condition condition) {
        this.condition = condition;
    }
}

