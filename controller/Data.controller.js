import crypto from 'crypto'


import { DeleteUrlById, GetAllUrls, StoreDataOnDatabase, UpdateClicks } from '../service/db.services.js';




export const getDashboardPage = async(req,res) => {

    const urls = await GetAllUrls();
    console.log(urls)
    return res.render("dashboard",{urls,error: req.query.error || null})

}
export const GetFormData = async(req,res) => {

    // console.log(req.body)
    const {originalUrl,shortCode} = req.body
    if(!originalUrl){
        return res.send({message:"Please Enter a Url"})
    }
   
    const urls = await GetAllUrls()
    const shortExist = urls.find((e) => e.short_code === shortCode)
    if(shortExist){
       return  res.render("dashboard",{urls, error:"Short code already exist"})
        
    }
    // console.log(urls)
    
     const Code = shortCode || crypto.randomBytes(4).toString("hex")
    //  console.log(Code)
      

     const DataObject = {
        id:Date.now().toString(),
        originalUrl,
        Code,
        click:0,
        
        create_at:null
     }
     StoreDataOnDatabase(DataObject)
    //  console.log(urls)
     const LoadData = await GetAllUrls()
     urls.push(LoadData)



    res.redirect("/")

   
}

export const ShortCode = async(req,res) => {

    const urls = await GetAllUrls()
    console.log(urls,"urls")
    const { shortCode } = req.params;

    console.log("REQ PATH:", req.path);
    console.log("shortCode param:", shortCode);
    if(shortCode == "stats"){

      res.render("stats",{urls})

    }

    if (!shortCode) return res.status(400).send("Missing shortcode");

    const item = urls.find(u => u.short_code === shortCode);

    if (!item) return res.status(404).send("Invalid short URL");

    item.clicks += 1;
    item.last_click = new Date();

    await UpdateClicks(shortCode);

    return res.redirect(item.original_url); 
}

export const  DeleteUrlController = async(req,res) => {
  console.log(req.params)

  try {
    const result =  await DeleteUrlById(req.params.id)
    console.log(result)
    res.redirect("/stats")
  } catch (error) {
    console.log(error)
    
  }


}

export const getStats = async(req,res) => {
  const urls =  await GetAllUrls()
  return res.render("statisics",{urls})
}

export const GetStatsDetailController = async(req,res) => {

  console.log(req.params)
  const {shortcode} = await req.params
  console.log(shortcode)
  const urls = await GetAllUrls()
  const data = urls.find(u => u.short_code == shortcode)
  console.log(data)
  res.render("detail",{data})
}
export const SearchUrls = async (req, res) => {
  try {
    const { q } = req.query;
    console.log("Searching:", q);

    if (!q || q.trim() === "") {
      return res.redirect("/stats");
    }

    const data = await GetAllUrls();

    const urls = data.filter(u =>
      u.short_code.toLowerCase().includes(q.toLowerCase()) ||
      u.original_url.toLowerCase().includes(q.toLowerCase())
    );

    console.log("Found:", urls);

    return res.render("statisics", { urls });

  } catch (error) {
    console.log(error);
    res.status(500).send("Search error");
  }
};