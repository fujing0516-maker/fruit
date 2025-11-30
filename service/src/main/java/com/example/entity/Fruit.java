package com.example.entity;

import jakarta.persistence.*;
import java.util.Date;

@Entity
@Table(name = "fruit")
public class Fruit {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer fruit_id;
    @Column(nullable = false)
    private String name;
    private String title;
    @Column(nullable = false)
    private Double price;
    @Column(nullable = false)
    private Double weight;
    @Column(nullable = false)
    private String origin;
    @Column(length = 1000)
    private String description;
    @Column(nullable = false)
    private String image_url;
    @Column(nullable = false)
    private String category;
    @Column(nullable = false)
    private Integer stock;
    @Temporal(TemporalType.TIMESTAMP)
    private Date create_time;
    @Temporal(TemporalType.TIMESTAMP)
    private Date update_time;
    @Column(nullable = false)
    private Integer is_available;

    public Integer getFruit_id() {
        return fruit_id;
    }
    public void setFruit_id(Integer fruit_id) {
        this.fruit_id = fruit_id;
    }
    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }
    public String getTitle() {
        return title;
    }
    public void setTitle(String title) {
        this.title = title;
    }
    public Double getPrice() {
        return price;
    }
    public void setPrice(Double price) {
        this.price = price;
    }
    public Double getWeight() {
        return weight;
    }
    public void setWeight(Double weight) {
        this.weight = weight;
    }
    public String getOrigin() {
        return origin;
    }
    public void setOrigin(String origin) {
        this.origin = origin;
    }
    public String getDescription() {
        return description;
    }
    public void setDescription(String description) {
        this.description = description;
    }
    public String getImage_url() {
        return image_url;
    }
    public void setImage_url(String image_url) {
        this.image_url = image_url;
    }
    public String getCategory() {
        return category;
    }
    public void setCategory(String category) {
        this.category = category;
    }
    public Integer getStock() {
        return stock;
    }
    public void setStock(Integer stock) {
        this.stock = stock;
    }
    public Date getCreate_time() {
        return create_time;
    }
    public void setCreate_time(Date create_time) {
        this.create_time = create_time;
    }
    public Date getUpdate_time() {
        return update_time;
    }
    public void setUpdate_time(Date update_time) {
        this.update_time = update_time;
    }
    public Integer getIs_available() {
        return is_available;
    }
    public void setIs_available(Integer is_available) {
        this.is_available = is_available;
    }
}

