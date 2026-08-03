import Button from "./Button";
import GoTo from "./GoTo";
import Logo from "./Logo";
import NavLinks from "./NavLinks";

function NavBar({ navigateToProducts, openItems }) {
  return (
    <navbar className="navbar_event_conference">
      <Logo companyName="Conference Expense Planner" />
      <div className="left_navbar">
        <NavLinks>
          <GoTo
            to="#venue"
            onClick={() => navigateToProducts("#venue")}
            linkText="Venue"
          />
          <GoTo
            to="#addons"
            onClick={() => navigateToProducts("#addons")}
            linkText="Add-ons"
          />
          <GoTo
            to="#meals"
            onClick={() => navigateToProducts("#meals")}
            linkText="Meals"
          />
        </NavLinks>
        <Button className="details_button" onClick={() => openItems()}>
          Show Details
        </Button>
      </div>
    </navbar>
  );
}

export default NavBar;
