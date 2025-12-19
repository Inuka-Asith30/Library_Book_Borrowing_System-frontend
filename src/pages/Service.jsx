import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import axios from 'axios';


function Service() {

    const[book ,getBook] = useState([]);

    

    // useEffect(() =>{
    //     axios.get("http://localhost:8080/all")
    //     .then(res=>getBook(res.data))
    //     .catch(err=>console.log(err));
    // },[]);

    // fetch("http://localhost:8080/all")
    // .then(res=>res.json())
    // .then(data=>console.log(data))

    const[savedbook,saveBook] = useState({
        id: 12,
        title: "KaliYugaya",
        author: "Sarasavi",
        publisher: "Martin Wickramasinghe",
        isbm: "Sinhala Literature",
        category: "978-955-31-0525-7",
        availableCopies: 10
    });

    

    const submit =() =>{
        axios.post("http://localhost:8080/save",savedbook)
        .then(res => console.log("data added !!"))
        .catch(err =>console.log(err))
    }

    // function printName(){
    //     console.log("Kamal");
    // }

    // printName();

    // const printName_1 = function(){
    //     console.log("Kamal_1");
    // }

    // printName_1();

    // const printName_2=() =>{
    //     console.log("Kamalaa");
    // }

    // printName_2();


    return (
        <>
            <div className="row">
                <Navbar />
            </div>
            <h1>Service</h1>
            <button onClick={submit}>Submit</button>
        </>
    )

    

}

export default Service