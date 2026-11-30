# Veterinary application 
This is a web application built for booking veterinary checkup and managing pet patients and their owners 

## Components 

1. Vet-UI

This is the frontend of the application written in Javascript and React

2. Veterinarska-ambulanta

This is the template backend of the application written in Javascript 

## Starting the application 

1. Manual start

For running the application manually on you machine, run `npm run dev` in 2 separete terminals - frontend and backend

The order of the execution does not matter

2. Container start

For running the application with Docker run `docker compose up --build`

Two containers will run - frontend and backend 

The application is configured to automatially recognize whether it is running inside a container or not 



