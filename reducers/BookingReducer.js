export const bookingReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];

    case "DELETE":
      return state.filter(
        (booking) => booking.id !== action.payload
      );

    default:
      return state;
  }
};