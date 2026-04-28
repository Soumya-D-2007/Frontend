import React from 'react'
import Navbar from "./components/Navbar"
import Body from "./components/Body";
import Footer from "./components/Footer"
import Middle from "./components/Middle"
import './App.css';
const App = () => {
  return (
    <div>
      <Navbar /> 
     < Middle/>
      <div className='body-cards'>
        <Body img="https://rukminim3.flixcart.com/image/659/820/xif0q/pendant-locket/z/3/n/na-na-5mukhip5-yashvriddhi-enriched-0-original-imahe6kbg65qpukz.jpeg?q=60&crop=false" name="Rudrakshi" price="₹100" />
        
        <Body img="https://rukminim3.flixcart.com/image/659/820/xif0q/jewellery-set/5/x/i/cultured-na-1-s02vsti-k85-js-house-of-common-original-imahhc4fggz6mwhr.jpeg?q=60&crop=false" name="Jwellary" price="₹800" />

        <Body img="https://rukminim3.flixcart.com/image/546/564/xif0q/trouser/z/s/8/36-fp-m15-bgl-fedelta-original-imahfefypftzhh4f.jpeg?q=60" name="Pant" price="₹400"/>

        <Body img="https://rukminim3.flixcart.com/image/546/564/xif0q/shopsy-shirt/g/o/i/xl-new-pop-skyblue-pink-vrlooks-original-imahkyf5atben3b5.jpeg?q=60" name="combo t-shirts" price="₹250"/>
         
        <Body img="https://rukminim3.flixcart.com/image/546/564/xif0q/shopsy-kids-dress/9/b/6/5-6-years-rj-frock-p-l-r-adtas-original-imahmejbztdgbt3f.jpeg?q=60" name="kids wear" price="₹300"/>
      </div>
      <div className='body-cards'>
        <Body img="https://rukminim3.flixcart.com/image/546/564/xif0q/sari/0/4/5/3-4-years-girls-ready-to-wear-saree-vraj-tex-fab-unstitched-enriched-0-original-imagtmpj24hjnf49.jpeg?q=60" name="kids saree" price="₹600"/>
       
       <Body img="https://rukminim3.flixcart.com/image/546/564/xif0q/shopsy-ethnic-set/i/j/t/xs-panel-leaf-p17-original-imahk7zyphhtmucn.jpeg?q=60" name="kurti" price="₹350"/>
       
        <Body img="https://rukminim3.flixcart.com/image/546/564/xif0q/shopsy-kurta/u/x/n/-original-imahgu7fkh8yszre.jpeg?q=60" name="combo tops" price="₹400"/>
         
        <Body img="https://rukminim3.flixcart.com/image/546/564/xif0q/shopsy-trouser/a/g/e/l-plain-trouser-set-tailored-trousers-tawaf-original-imahmk8erymmhuyk.jpeg?q=60" name="formal pants" price="₹250"/>
         
        <Body img="https://rukminim3.flixcart.com/image/546/564/xif0q/sari/0/q/i/free-organza-net-firozi-ai-vraggi-unstitched-original-imahjh9zsh24fhz9.jpeg?q=60" name="saree" price="₹600"/>
      </div>
      <Footer />
    </div>
  )
}

export default App