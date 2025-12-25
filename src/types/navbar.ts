/**
 * Navbar Types
 * 
 * This file defines the types and interfaces related to the navigation bar.
 * 
 * @export
 * @interface NavLink
 */
export interface NavLink {
    /**
     * path
     * The route path for the navigation link.
     * @type {string}
     * @memberof NavLink
     */
    path: string;

    /**
     * label
     * The display label for the navigation link.
     * @type {string}
     * @memberof NavLink
     */
    label: string;

    /**
     * icon?
     * An optional icon for the navigation link.
     * @type {string}
     * @memberof NavLink
     */
    icon?: string;

    /**
     * external?
     * Indicates if the link is an external URL.
     * @type {boolean}
     * @memberof NavLink
     */
    external?: boolean;
}