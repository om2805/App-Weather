package com.upg.appweather.dto;

public class ForecastDay {
    private String date;
    private long date_epoch;
    private Day day;

    public String getDate() {
        return date;
    }
    public void setDate(String date) {
        this.date = date;
    }
    public long getDate_epoch() {
        return date_epoch;
    }
    public void setDate_epoch(long date_epoch) {
        this.date_epoch = date_epoch;
    }
    public Day getDay() {
        return day;
    }
    public void setDay(Day day) {
        this.day = day;
    }
}
