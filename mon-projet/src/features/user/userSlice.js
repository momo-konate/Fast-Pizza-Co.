import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getAddress } from '../../services/apiGeocoding';

function getPosition() {
  return new Promise(function (resolve, reject) {
    navigator.geolocation.getCurrentPosition(resolve, reject);
  });
}

export const fetchAddress = createAsyncThunk(
  'user/fetchAddress',
  async function () {
    // 1) On récupère la position GPS de l'utilisateur
    const positionObj = await getPosition();
    const position = {
      latitude: positionObj.coords.latitude,
      longitude: positionObj.coords.longitude,
    };

    const addressObj = await getAddress(position);
    const address = `${addressObj?.locality}, ${addressObj?.city} ${addressObj?.postcode}, ${addressObj?.countryName}`;

    return { position, address };
  }
);

const initialState = {
  username: '',
  status: 'idle',
  address: '',
  phone: '',
  position: {},
  error: '',
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Correction : Nom plus explicite et mise à jour de la position
    updateUser: (state, action) => {
      state.username = action.payload.username;
      state.address = action.payload.address;
      state.phone = action.payload.phone;
      state.position = action.payload.position;
    },
    // Si tu veux juste mettre à jour l'adresse plus tard
    updateAddress: (state, action) => {
      state.address = action.payload;
    },
  },
  extraReducers: (builder) =>
    builder
      // 1. Pour .pending
      .addCase(fetchAddress.pending, (state) => {
        state.status = 'loading';
      })

      // 2. Pour .fulfilled, GARDE 'action', car on a besoin de 'action.payload'
      .addCase(fetchAddress.fulfilled, (state, action) => {
        state.position = action.payload.position;
        state.address = action.payload.address;
        state.status = 'idle';
      })

      // 3. Pour .rejected, tu peux aussi supprimer 'action' si tu n'affiches pas l'erreur précise
      .addCase(fetchAddress.rejected, (state) => {
        state.status = 'error';
        state.error =
          ' Oups ! Impossible de vous localiser. Vérifiez que votre GPS est activé ou saisissez votre adresse à la main. 🍕';
      }),
});

export const { updateUser, updateAddress } = userSlice.actions;

export default userSlice.reducer;
