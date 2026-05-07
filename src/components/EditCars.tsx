import { useState } from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import type { Car, CarData } from '../types';
import CarForm from './CarForm'

type EditCarProps = {
    car: CarData;
    handleUpdate: (url: string, updateCar: Car) => void;
}

export default function EditCar(props: EditCarProps) {
  const [open, setOpen] = useState(false);
  const [car, setCar] = useState<Car>({
    brand: "",
    model: "",
    color: "",
    fuel: "",
    modelYear: new Date().getFullYear(),
    price: 0
  })

  const handleClickOpen = () => {
    setCar({
        brand: props.car.brand,
        model: props.car.model,
        fuel: props.car.fuel,
        color: props.car.color,
        modelYear: props.car.modelYear,
        price: props.car.price
    })
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleSubmit = () => {
    props.handleUpdate(props.car._links.self.href, car);
    handleClose();
  };

  return (
    <>
      <Button size='small' onClick={handleClickOpen}>
        Edit
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Edit Car</DialogTitle>
        <CarForm car={car} setCar={setCar} />
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSubmit}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
/* 
<DialogContent>
          
            <TextField
              required
              margin="dense"
              label="Brand"
              value={car.brand}
              onChange={e => setCar({...car, brand: e.target.value})}
              fullWidth
              variant="standard"
            />
            <TextField
              required
              margin="dense"
              label="Model"
              value={car.model}
              onChange={e => setCar({...car, model: e.target.value})}
              fullWidth
              variant="standard"
            />
            <TextField
              required
              margin="dense"
              label="Color"
              value={car.color}
              onChange={e => setCar({...car, color: e.target.value})}
              fullWidth
              variant="standard"
            />
            <TextField
              required
              margin="dense"
              label="Fuel"
              value={car.fuel}
              onChange={e => setCar({...car, fuel: e.target.value})}
              fullWidth
              variant="standard"
            />
            <TextField
              required
              margin="dense"
              label="Model Year"
              value={car.modelYear}
              onChange={e => setCar({...car, modelYear: parseInt(e.target.value) || 0})}
              fullWidth
              variant="standard"
            />
            <TextField
              required
              margin="dense"
              label="Price"
              type='number'
              value={car.price}
              onChange={e => setCar({...car, price: parseFloat(e.target.value) || 0})}
              fullWidth
              variant="standard"
            />
          
        </DialogContent> */