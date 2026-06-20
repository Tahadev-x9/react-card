import React from "react"

import Card from './components/Card'


function App() {




const jobOpening = [
  {
    "brandLogo": "https://cdn.vectorstock.com/i/1000v/48/30/google-logo-symbol-vector-46334830.jpg",
    "companyName": "Google",
    "datePosted": "5 days ago",
    "post": "Software Engineer",
    "tag1": "Full Time",
    "tag2": "Junior Level",
    "pay": "$58",
    "location": "Bangalore, India"
  },
  {
    "brandLogo": "https://static.vecteezy.com/system/resources/previews/055/210/890/non_2x/meta-logo-square-rounded-meta-logo-meta-logo-free-download-free-png.png",
    "companyName": "Meta",
    "datePosted": "2 weeks ago",
    "post": "Frontend Engineer",
    "tag1": "Full Time",
    "tag2": "Mid Level",
    "pay": "$65",
    "location": "Mumbai, India"
  },
  {
    "brandLogo": "https://images.seeklogo.com/logo-png/40/2/amazon-icon-logo-png_seeklogo-405254.png",
    "companyName": "Amazon",
    "datePosted": "10 days ago",
    "post": "Cloud Support Engineer",
    "tag1": "Full Time",
    "tag2": "Junior Level",
    "pay": "$45",
    "location": "Hyderabad, India"
  },
  {
    "brandLogo": "https://images.icon-icons.com/2429/PNG/512/apple_logo_icon_147318.png",
    "companyName": "Apple",
    "datePosted": "3 weeks ago",
    "post": "iOS Developer",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pay": "$82",
    "location": "Bangalore, India"
  },
  {
    "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTr7Jf_fF_1FFQKK0Emy7u1yGRz9PhHEyO0NMpGTN4FXcbPzAwc1N6ftRVT&s=10",
    "companyName": "Microsoft",
    "datePosted": "1 week ago",
    "post": "Backend Engineer",
    "tag1": "Full Time",
    "tag2": "Mid Level",
    "pay": "$72",
    "location": "Pune, India"
  },
  {
    "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ91gke83AgsjipPMZmrsDP0-K7oWgm4ZCkxZNh9Exo3Q&s=10",
    "companyName": "Netflix",
    "datePosted": "4 days ago",
    "post": "Platform Engineer",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pay": "$95",
    "location": "Remote"
  },
  {
    "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpbMlH4aVOECZHs_x1z0uLFdmsgXtQSw-VyMpZgWF7rw&s=10",
    "companyName": "NVIDIA",
    "datePosted": "6 days ago",
    "post": "AI Engineer",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pay": "$88",
    "location": "Bangalore, India"
  },
  {
    "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvUKjFWDizIcm5drqniSODQ5YgztVV0sfUKv6H9tgjyA&s=10",
    "companyName": "Uber",
    "datePosted": "8 days ago",
    "post": "Data Engineer",
    "tag1": "Full Time",
    "tag2": "Mid Level",
    "pay": "$68",
    "location": "Hyderabad, India"
  },
  {
    "brandLogo": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQcJCy39t05xiO6qLoYFJcLkIoSERWPX0sOvntBbsUaA&s=10",
    "companyName": "Airbnb",
    "datePosted": "10 weeks ago",
    "post": "Full Stack Engineer",
    "tag1": "Part Time",
    "tag2": "Senior Level",
    "pay": "$80",
    "location": "Remote"
  },
  {
    "brandLogo": "https://cdn.sologo.ai/2025/0102/20250102113948245.png",
    "companyName": "OpenAI",
    "datePosted": "12 days ago",
    "post": "Machine Learning Engineer",
    "tag1": "Full Time",
    "tag2": "Senior Level",
    "pay":  "$110",
    "location": "San Francisco, USA"
  }
]




  

  return (

      <div className='parent'>
     
    {jobOpening.map(function(elem){
      return <Card  company = {elem.companyName} post ={elem.post}  tag1 = {elem.tag1} tag2 = {elem.tag2} pay = {elem.pay} location = {elem.location} datePosted = {elem.datePosted} brandLogo = {elem.brandLogo}/>
    })}



    </div>

  
  )
}

export default App
