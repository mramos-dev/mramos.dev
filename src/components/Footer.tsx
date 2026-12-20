import linkedInLogo from '../img/in.png';
import githubLogo from '../img/gh.png';
import { Navbar, Alignment, AnchorButton } from "@blueprintjs/core";
import { useMediaQuery } from '../hooks';

export const Footer = () => {
    const showUsernames = useMediaQuery('(min-width: 475px)');

    return (
        <footer>
            <Navbar>
                <Navbar.Group align={Alignment.START}>
                    <Navbar.Heading>Do Great Things!</Navbar.Heading>
                </Navbar.Group>
                <Navbar.Group align={Alignment.END}>
                    <AnchorButton
                        variant="minimal"
                        href="https://www.linkedin.com/in/marco-ramos-dev"
                        icon={<img src={linkedInLogo} alt="LinkedIn" height={20} />}
                        text={showUsernames ? "marco-ramos-dev" : undefined} />
                    <AnchorButton
                        variant="minimal"
                        href="https://github.com/mramos-dev"
                        icon={<img src={githubLogo} alt="GitHub" height={20} />}
                        text={showUsernames ? "mramos-dev" : undefined} />
                </Navbar.Group>
            </Navbar>
        </footer>
    );
};
