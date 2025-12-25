/**
 * Navbar Library
 * 
 * This file contains utility functions and constants related to the navigation bar.
 * 
 * @export
 */
import e from 'express';
import { NavLink } from '../types/navbar';

export const NAVBAR_HEIGHT = 60;

/**
 * defaultNavLinks
 * 
 * Provides the default navigation links for the application.
 * @returns An array of default navigation links
 */
export function defaultNavLinks(): NavLink[] {
    return [
        { path: '', label: 'Home' },
        { path: 'about', label: 'About' },
        { path: 'invitation', label: 'Invitation' },
        { path: 'photos', label: 'Photos' },
        { path: 'blog', label: 'Blog' },
    ];
}