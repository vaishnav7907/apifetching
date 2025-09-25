import React, { useEffect, useState } from 'react'
import axios, { } from 'axios'
import './Apifetch.css'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const Apifetching = () => {
    const [data, setdata] = useState([])
    const getapi = async () => {
        const response = await axios.get("https://dummyjson.com/recipes")
        console.log(response.data.recipes);
        setdata(response.data.recipes)
    }
    useEffect(() => {
        getapi()
    }, [])
    return (
        <div className='maindiv'>
            <Card
                style={{
                    width: '18rem',
                    display: 'flex',
                    flexDirection: 'row'
                }}
                className='displY'
            >
                {data.map((products) => (
                    <div  >
                        <Card.Img variant="top" src={products.image} style={{ width: 430, }} className='imgg' />
                        <Card.Body >
                            <Card.Title >
                                <h1> {products.name}</h1>
                            </Card.Title>
                        </Card.Body>
                    </div>
                ))}
            </Card>
        </div>
    )
}

export default Apifetching
