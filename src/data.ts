import {HeartPulse, Brain, Wind, Bone, Droplets, Eye, Activity} from 'lucide-react'
export const icons=[HeartPulse, Brain, Wind, Bone, Droplets, Eye, Activity]
export const departments=[
 ['Cardiology','Heart','Heart rhythm, circulation and long-term cardiac care.','Cardiac consultation','Rhythm assessment','Heart health review','Aorta','Right ventricle'],
 ['Neurology','Brain','Specialist care for the brain, spinal cord and nerves.','Headache clinic','Movement assessment','Nerve studies','Cerebrum','Brain stem'],
 ['Pulmonology','Lungs','Respiratory consultations for breathing and sleep concerns.','Lung function testing','Asthma clinic','Sleep consultation','Trachea','Right lung'],
 ['Orthopaedics','Skeleton','Support for bones, joints and movement through recovery.','Joint clinic','Sports injuries','Rehabilitation','Shoulder','Femur'],
 ['Nephrology','Kidneys','Kidney function, fluid balance and ongoing renal support.','Kidney function review','Renal nutrition','Dialysis consultation','Left kidney','Right kidney'],
 ['Ophthalmology','Eye','Eye health, vision assessment and specialist review.','Vision testing','Retinal imaging','Cataract clinic','Iris','Pupil'],
 ['Gastroenterology','Digestive system','Care for the digestive tract, liver and pancreas.','Digestive health review','Liver clinic','Endoscopy','Stomach','Large intestine']
].map(([name,organ,description,a,b,c,top,bottom],id)=>({id,name,organ,description,services:[a,b,c],top,bottom,slug:name.toLowerCase(),Icon:icons[id]}))
export const doctors=[
 ['Arun Krishnan','Interventional cardiology','MD, DM','18'],
 ['Meera Raman','Clinical neurology','MD, DM','14'],
 ['Karthik Iyer','Respiratory medicine','MD','9'],
 ['Lakshmi Nair','Joint reconstruction','MS','19'],
 ['Suresh Kumar','Renal medicine','MD, DM','22'],
 ['Ananya Rao','Retina and vision care','MS','10'],
 ['Vikram Menon','Digestive medicine','MD, DM','13'],
 ['Priya Srinivasan','Preventive cardiology','MD, DM','21'],
 ['Ravi Chandran','Movement disorders','MD, DM','24']
].map(([name,role,degree,years],id)=>({id,name:'Dr. '+name,role,degree,years,dept:departments[id%7],img:'/doctor'+id+'.webp',slug:name.toLowerCase().replace(' ','-')}))
export const photos=['Main reception','MRI suite','Surgical robotics','Operating theatre','Diagnostic laboratory','Consultation','Hospital entrance','Private room','Emergency entrance']
export const photo=(i:number)=>'/photo'+i+'.webp'
export const routes:Record<string,string>={
 '/':'Home','/about':'About Us','/specialities':'Medical Specialities','/doctors':'Find a Doctor','/explorer':'3D Medical Explorer','/technology':'Medical Technology','/diagnostics':'Diagnostic Services','/robotics':'Robotic & Advanced Care','/emergency':'Emergency Services','/packages':'Health Packages','/portal':'Patient Portal','/appointment':'Book Appointment','/gallery':'Hospital Gallery','/library':'Health Library','/careers':'Careers','/contact':'Contact Us'
}
export const packages=[
 ['Essential','1,499','General consultation','Blood count','Glucose screening'],
 ['Heart health','3,499','Cardiology consultation','Resting ECG','Lipid profile'],
 ['Comprehensive','5,999','General consultation','Kidney and liver panels','Vision and heart review']
]

