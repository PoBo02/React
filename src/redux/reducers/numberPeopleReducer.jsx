 export const numberPeopleReducer = (state = 'https://i.pravatar.cc/?u=1', action) => {

            switch (action.type) {
                case 'CHANGE_TINDER_PEOPLE': {
                    state = `https://i.pravatar.cc/?u=${action.payload}`
                };
                    break
            }

            return state;

        }