import AuthLayout from '@/components/Layouts/AuthLayout';
import DefaultLayout from '@/components/Layouts/DefaultLayout';
import Login from '@/pages/Auth/Login';
import HomePage from '@/pages/Home/HomePage';

import { Routes, Route } from "react-router-dom";
import ProtectRoute from './ProtectRoute';
import type Contacts from '@/pages/Contacts/Contacts';

import Role from '@/pages/Role/Role';
import Cities from '@/pages/Cities/Cities';
import Countries from '@/pages/Countries/Countries';
import Slider from '@/pages/Sliders/Sliders';
import EditSliders from '@/pages/Sliders/EditSliders';
import Gifts from '@/pages/Gifts/Gifts';
import Coupons from '@/pages/Coupons/Coupons';
import Faqs from '@/pages/Faqs/Faqs';
import Users from '@/pages/Users/Users';
import Orders from '@/pages/Orders/Orders';
import EditCoupons from '@/pages/Coupons/EditCoupons';
import AddSlider from '@/pages/Sliders/AddSlider';
import AddCoupons from '@/pages/Coupons/AddCoupons';
import Packages from '@/pages/Packages/Packages';
import EditPackages from '@/pages/Packages/EditPackages';
import AddPackages from '@/pages/Packages/AddPackeges';
import Settings from '@/pages/Settings/Settings';
import Brands from '@/pages/Brands/Brands';
import Profile from '@/pages/Profile/Profile';

const RoutePaths = () => {
    return (
        <Routes>


            {/* Authentication Layout */}

            <Route element={<AuthLayout />}>
                <Route path="/login" element={<Login />} />
            </Route>


            {/* Protect Auth */}
            <Route element={<ProtectRoute />}>

                {/* Default Layout */}
                <Route element={<DefaultLayout />}>

                    <Route path="/home" element={<HomePage />} />
                    <Route path="/" element={<HomePage />} />

                    <Route path="/profile" element={<Profile />} />
                    {/* Placeholder routes to keep sidebar navigation functional */}
                    {/* Sliders */}
                    <Route path="/sliders" element={<Slider />} />
                    <Route path="/sliders/add" element={<AddSlider />} />
                    <Route path="/sliders/edit/:id" element={<EditSliders />} />
                    
                    
                    <Route path="/faqs" element={<Faqs />} />


                    <Route path="/orders" element={<Orders />} />
                    <Route path="/contacts" element={<Contacts />} />
                    <Route path="/packages" element={<Packages />} />
                    <Route path="/brands" element={<Brands />} />
                    <Route path="/packages/add" element={<AddPackages />} />
                    <Route path="/packages/edit/:id" element={<EditPackages />} />

                    <Route path="/gifts" element={<Gifts />} />
                    <Route path="/coupons" element={<Coupons />} />
                    <Route path="/coupons/add" element={<AddCoupons />} />
                    <Route path="/coupons/edit/:id" element={<EditCoupons    />} />
                    <Route path="/applications" element={<HomePage />} />
                    <Route path="/countries" element={<Countries />} />
                    <Route path="/admin-notifications" element={<HomePage />} />
                    <Route path="/notifications" element={<HomePage />} />
                    <Route path="/role" element={<Role />} />
                    <Route path="/users" element={<Users />} />
                    <Route path="/cities" element={<Cities />} />
                    <Route path="/settings" element={<Settings />} />
                </Route>
            </Route>

        </Routes>
    )
}

export default RoutePaths
