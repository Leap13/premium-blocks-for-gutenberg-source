import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import SettingsRoute from "./SettingsRoute";
import Header from "../layout/Header";
import Alert from "../features/Alert/Alert";

const SettingsWrap = () => {
    return (
        <Router>
            <Header />
            <Alert />
            <Routes>

                <Route path="*" element={<SettingsRoute/>} />
                 
                </Routes>
        </Router>
    );
};

export default SettingsWrap;
