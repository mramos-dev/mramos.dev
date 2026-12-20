import type { Contact } from '../interfaces';

import { Navbar, Alignment, Button, AnchorButton, Menu, MenuItem, MenuDivider, PopoverNext } from "@blueprintjs/core";
import { useMediaQuery } from '../hooks';

export const Header = ({ contact, useDarkTheme, onToggleDark, onToggleAbout }: {
    contact: Contact,
    useDarkTheme: boolean,
    onToggleDark: (useDark: boolean) => void,
    onToggleAbout: (open: boolean) => void,
}) => {
    // Narrower screens move these links from the navbar into the menu.
    const showNavLinks = useMediaQuery('(min-width: 410px)');
    const showContactLinks = useMediaQuery('(min-width: 460px)');
    const showContactText = useMediaQuery('(min-width: 769px)');

    return (
        <header>
            <Navbar>
                <Navbar.Group align={Alignment.START}>
                    <Navbar.Heading>Marco Ramos</Navbar.Heading>
                    <Navbar.Divider />
                    {showNavLinks && <Button variant="minimal" icon="home" text="Home" />}
                    {showNavLinks && <AnchorButton
                        variant="minimal"
                        icon="document"
                        text="Resume"
                        href="resume.pdf"
                        download />}
                </Navbar.Group>
                <Navbar.Group align={Alignment.END}>
                    {showContactLinks && <AnchorButton
                        variant="minimal"
                        icon="phone"
                        aria-label={`Call ${contact.phone}`}
                        text={showContactText ? contact.phone : null}
                        href={`tel:${contact.phone}`} />}
                    {showContactLinks && <AnchorButton
                        variant="minimal"
                        icon="envelope"
                        aria-label={`Email ${contact.email}`}
                        text={showContactText ? contact.email : null}
                        href={`mailto:${contact.email}`} />}
                    <PopoverNext
                        content={
                            <Menu>
                                {!showNavLinks && <MenuItem icon="home" text="Home" />}
                                {!showNavLinks && <MenuItem
                                    icon="document"
                                    text="Resume"
                                    href="resume.pdf"
                                    download />}
                                {!showNavLinks && <MenuDivider />}
                                {!showContactLinks && <MenuItem
                                    icon="phone"
                                    text={contact.phone}
                                    href={`tel:${contact.phone}`} />}
                                {!showContactLinks && <MenuItem
                                    icon="envelope"
                                    text={contact.email}
                                    href={`mailto:${contact.email}`} />}
                                {!showContactLinks && <MenuDivider />}
                                <MenuItem
                                    icon={useDarkTheme ? "flash" : "moon"}
                                    text={useDarkTheme ? "Light theme" : "Dark theme"}
                                    onClick={() => onToggleDark(!useDarkTheme)}
                                />
                                <MenuItem
                                    icon="application"
                                    text="About"
                                    onClick={() => onToggleAbout(true)}
                                />
                            </Menu>
                        }
                        interactionKind="click"
                        placement="left-start"
                    >
                        <Button variant="minimal" icon="menu" aria-label="Menu" />
                    </PopoverNext>
                </Navbar.Group>
            </Navbar>
        </header>
    );
};
