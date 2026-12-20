
import { Routes, Route, Link } from 'react-router-dom'

import PublicLayout from '../layouts/PublicLayout'

import LandingPage from '../pages/public/LandingPage'
import LoginPage from '../pages/public/LoginPage'
import OrganizationRegisterPage from '../pages/public/OrganizationRegisterPage'
import SupplierRegisterPage from '../pages/public/SupplierRegisterPage'

function AppRoutes() {
    return (
        <Routes>

            <Route path="/" element={<PublicLayout />}>

                <Route index element={<LandingPage />} />

                <Route
                    path="login"
                    element={<LoginPage />}
                />

                <Route
                    path="register/organization"
                    element={<OrganizationRegisterPage />}
                />

                <Route
                    path="register/supplier"
                    element={<SupplierRegisterPage />}
                />

                <Route
                    path="*"
                    element={
                        <div className="py-24 text-center">
                            <h1 className="text-4xl font-bold">
                                404 - Page Not Found
                            </h1>

                            <Link
                                to="/"
                                className="mt-4 inline-block text-primary"
                            >
                                Return to Home
                            </Link>
                        </div>
                    }
                />

            </Route>

        </Routes>
    )
}

export default AppRoutes
