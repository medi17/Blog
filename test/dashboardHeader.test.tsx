import {fireEvent, render, screen} from '@testing-library/react';
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import { describe, it, expect, vi } from "vitest";
import { logout } from "@/app/actions/auth";


vi.mock('@/app/actions/auth', () => ({
  logout: vi.fn(),
}))

describe('Dashboard Header', ()=>{
    const user = {
        id:'1', 
        role: "admin" as "admin", 
        name: 'admin', 
        email: 'admin@example.com' 
    }

    it('renders a default dashbord header', () => {

        render(<DashboardHeader user={null}/>)

        expect(screen.getByText(/Welcome back!/i)).toBeInTheDocument();
        expect(screen.getByText("username")).toBeInTheDocument();
    })

    it('renders loggedin admin dashbord header', () => {

        render(<DashboardHeader user={user}/>)

        expect(screen.getByText(/Welcome back!/i)).toBeInTheDocument();
        expect(screen.getByText("admin")).toBeInTheDocument();
    })

    it("toggles dropdown menu when button is clicked", () => {
        render(<DashboardHeader user={user} />);

        const button = screen.getByRole("button");
        
        expect(screen.queryByText("Profile")).not.toBeInTheDocument();

        fireEvent.click(button);
        expect(screen.getByText("Profile")).toBeInTheDocument();
        expect(screen.getByText("Settings")).toBeInTheDocument();

        fireEvent.click(button);
        expect(screen.queryByText("Profile")).not.toBeInTheDocument();
    });

    it("calls logout when Sign Out is clicked", () => {
        render(<DashboardHeader user={user} />); 
        
        const button = screen.getByRole("button")

        fireEvent.click(button)

        const logoutBtn = screen.getByText("Sign Out");
        fireEvent.click(logoutBtn);

        expect(logout).toHaveBeenCalled();
    })
})