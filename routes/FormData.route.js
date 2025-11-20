import { Router } from "express"
import { DeleteUrlController, getDashboardPage, GetFormData, getStats, GetStatsDetailController, SearchUrls, ShortCode } from "../controller/Data.controller.js"

const route = Router()

route.get("/",getDashboardPage)

route.get("/stats",getStats)

route.post("/shorten",GetFormData)
route.get("/search",SearchUrls)
route.get("/stats/:shortcode",GetStatsDetailController)

route.get("/:shortCode",ShortCode)




route.post("/delete/:id", DeleteUrlController)

export const routes = route