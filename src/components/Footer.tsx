import linkedInLogo from '../img/in.png';
import githubLogo from '../img/gh.png'
import { Navbar, Alignment, AnchorButton } from "@blueprintjs/core";
import { useMediaQuery } from '../hooks';

export const Footer = () => {
    const showUsernames = useMediaQuery('(min-width: 475px)');

    return (
        <footer>
            <Navbar>
                <Navbar.Group align={Alignment.LEFT}>
                    <Navbar.Heading>Do Great Things!</Navbar.Heading>
                </Navbar.Group>
                <Navbar.Group align={Alignment.RIGHT}>
                    <AnchorButton
                        variant="minimal"
                        href="https://www.linkedin.com/in/marco-ramos-dev"
                        text={
                            <span>
                                <img src={linkedInLogo} alt="LinkedIn" height={20} /> {showUsernames && "marco-ramos-dev"}
                            </span>} />
                    <AnchorButton
                        variant="minimal"
                        href="https://github.com/mramos-dev"
                        text={
                            <span>
                                <img src={githubLogo} alt="GitHub" height={20} /> {showUsernames && "mramos-dev"}
                            </span>} />
                </Navbar.Group>
            </Navbar>
        </footer>
    );
};
