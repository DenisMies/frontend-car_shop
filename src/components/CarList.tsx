import { useEffect, useState } from "react";
import type { CarData, Car } from "../types";
import { DataGrid, type GridColDef, type GridRenderCellParams } from "@mui/x-data-grid";
import { Button } from "@mui/material";
import Stack from "@mui/material/Stack";
import AddCar from "./AddCar";
import EditCars from "./EditCars";
import Snackbar from "@mui/material/Snackbar";
import { fetchCar, saveCar } from "../carapi";



function CarList() {
    const [cars, setCars] = useState<CarData[]>([]);
    const [open, setOpen] = useState(false);

    const columns: GridColDef[] = [
        {field: "brand", width: 200, headerName: "Brand"},
        {field: "model", width: 150, headerName: "Model"},
        {field: "color", headerName: "Color"},
        {field: "fuel", headerName: "Fuel"},
        {field: "modelYear", headerName: "Model year"},
        {field: "price", headerName: "Price (€)"},
        {
            field: "_links.self.href",
            headerName: "",
            sortable: false,
            filterable: false,
            disableColumnMenu: true,
            renderCell: (params: GridRenderCellParams) =>
                <Button color="error" size="small" onClick={() => handleDelete(params.id as string)}>
                    DELETE
                </Button>
        },
        {
            field: "_links.car.href",
            headerName: "",
            sortable: false,
            disableColumnMenu: false,
            renderCell: (params: GridRenderCellParams) => 
            <EditCars car={params.row} handleUpdate={handleUpdate} />
        }
    ]

    const getCars = () => {
        /* fetch(import.meta.env.VITE_API_URL + "/cars")
        .then(response => {
            if (!response.ok)
                throw new Error("Error when fetching cars");

         return response.json()
        }) */
       fetchCar()
        .then(data => setCars(data._embedded.cars))
        .catch(err => console.error(err));
    }

    const handleDelete = (url: string) => {
        if(window.confirm("Are you sure?")) {
        fetch(url, {
            method: "DELETE"
        })
        .then(response => {
            if (!response.ok)
                throw new Error("Error when deleting a car");

        return response.json();
        })
        .then(() => {
            getCars();
            setOpen(true);
        })
        .catch(err => console.error(err));
        }
    }

    const handleAdd = (car: Car) => {
        /* fetch(import.meta.env.VITE_API_URL + "/cars", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(car)
        })
        .then(response => {
            if (!response.ok)
                throw new Error("Error when adding a new car");

            return response.json();
        }) */
        saveCar(car)
        .then(() => getCars())
        .catch(err => console.error(err));
    }

    const handleUpdate =(url: string, updateCar: Car) => {
        fetch(url, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updateCar)
        })
        .then(response => {
            if(!response.ok)
                throw new Error("Error when editing a car");

            return response.json();
        })
        .then(() => getCars())
        .catch(err => console.error(err));
    }



    useEffect(() => {
        getCars();
    }, [])

    return(
        <>
            <Stack sx={{mt:2, mb: 2}} direction="row">
                <AddCar handleAdd={handleAdd} />
            </Stack>
            <div style={{width: "90%", height: 500 }} >
            <DataGrid
            columns={columns}
            rows={cars}
            getRowId={row => row._links.self.href}
            autoPageSize
            rowSelection={false}
                 />
            </div>
            <Snackbar 
                open={open}
                autoHideDuration={3000}
                onClose={() => setOpen(false)}
                message="Car deleted succesfully"
            />
        </>
    );
}

export default CarList;