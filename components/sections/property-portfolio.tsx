"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Maximize2 } from "lucide-react"
import Image from "next/image"

const properties = [
  {
    id: 1,
    name: "Lekki Gardens Phase 1",
    location: "Lagos",
    size: "500 sqm",
    title: "Survey Plan",
    price: "₦5,000,000",
    roi: "18%",
    payment: "Flexible 12-24 months",
    img: "/lekki-garden.png"
  },
  {
    id: 2,
    name: "Ogun Waterfront Estate",
    location: "Ogun",
    size: "750 sqm",
    title: "Excision",
    price: "₦6,500,000",
    roi: "16%",
    payment: "Flexible 12-24 months",
    img: "/ogun-waterfront.png"
  },
  {
    id: 3,
    name: "Lagos Island Premium",
    location: "Lagos",
    size: "1000 sqm",
    title: "C of O",
    price: "₦12,000,000",
    roi: "20%",
    payment: "Flexible 12-24 months",
    img: "/lagos-island-pre.png"
  },
  {
    id: 4,
    name: "Ogun Residential Hub",
    location: "Ogun",
    size: "600 sqm",
    title: "Survey Plan",
    price: "₦4,200,000",
    roi: "15%",
    payment: "Flexible 12-24 months",
    img: "/ogun-residential-hub.png"
  },
  {
    id: 5,
    name: "Ilorin GRA Extension",
    location: "Kwara",
    size: "650 sqm",
    title: "C of O",
    price: "₦3,800,000",
    roi: "17%",
    payment: "Flexible 12-24 months",
    img: "/ilorin-gra-exten.png"
  },
  {
    id: 6,
    name: "Kwara Tech Park Estate",
    location: "Kwara",
    size: "800 sqm",
    title: "Survey Plan",
    price: "₦4,500,000",
    roi: "19%",
    payment: "Flexible 12-24 months",
    img: "/kwara.png"
  },
]

export function PropertyPortfolio() {
  const [filters, setFilters] = useState({ location: "all", sort: "price" })

  const filtered = properties.filter((p) => filters.location === "all" || p.location === filters.location)

  return (
    <section className="py-16 md:py-24 bg-secondary" id="properties">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-balance">Property Portfolio</h2>
        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
          Browse our verified listings and find your investment opportunity
        </p>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div>
            <label className="text-sm font-semibold block mb-2">Location</label>
            <select
              className="bg-background border border-border rounded-lg px-4 py-2 text-foreground"
              onChange={(e) => setFilters({ ...filters, location: e.target.value })}
            >
              <option value="all">All Locations</option>
              <option value="Lagos">Lagos</option>
              <option value="Ogun">Ogun</option>
              <option value="Kwara">Kwara</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold block mb-2">Sort By</label>
            <select
              className="bg-background border border-border rounded-lg px-4 py-2 text-foreground"
              onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
            >
              <option value="price">Price</option>
              <option value="roi">ROI</option>
              <option value="size">Size</option>
            </select>
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((property) => (
            <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow relative">
              {/* Property Image Placeholder */}
              <img src={property.img} className="absolute top-0 h-50 my-0 object-center object-cover w-full" >
                
              </img >

              <CardContent className="p-6 pt-52">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-xl font-bold">{property.name}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1">
                      <MapPin className="h-4 w-4" /> {property.location}
                    </p>
                  </div>
                  <span className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    {property.roi} ROI
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Land Size</p>
                    <p className="font-semibold flex items-center gap-1">
                      <Maximize2 className="h-4 w-4" /> {property.size}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Title</p>
                    <p className="font-semibold">{property.title}</p>
                  </div>
                </div>

                <div className="mb-4 pb-4 border-b border-border">
                  <p className="text-muted-foreground text-sm mb-1">Starting Price</p>
                  <p className="text-2xl font-bold text-primary">{property.price}</p>
                  <p className="text-xs text-muted-foreground mt-1">{property.payment}</p>
                </div>

                <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                  View Details & Invest
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
