import React, { createContext, useState } from 'react';

// Create context
export const BMIContext = createContext();

export const BMIProvider = ({ children }) => {
    const [bmiData, setBmiData] = useState(null);

    const updateBMI = (newData) => {
        setBmiData(newData);
    };

    return (
        <BMIContext.Provider value={{ bmiData, updateBMI }}>
            {children}
        </BMIContext.Provider>
    );
};
