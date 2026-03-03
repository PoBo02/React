export const numberReducer = (stateNumber = 10, action) => {
            if (action.type == 'Change_Number_Action') {
                stateNumber = stateNumber + action.payload;
            }
            return stateNumber; 
        }// imutable (tính chất bất biến của redux) shallow compare (so sánh địa chỉ bộ nhớ zz)