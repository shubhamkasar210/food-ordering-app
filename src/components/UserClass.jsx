import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      userInfo: {
        name: "Dummy",
        location: "Default",
        avatar_url:"http://dummy-photo.com"
      },
    };
  }

  async componentDidMount() {
    const data = await fetch("https://api.github.com/users/shubhamkasar210");
    const json = await data.json();

    this.setState({
      userInfo: json,
    });
  }

  componentDidUpdate() {
  }

  componentWillUnmount() {
  }

  render() {
    const { name, location } = this.state.userInfo;

    return (
      <div className="user-card">
        <h1>Name - {name}</h1>
        <h3>Location-{location}</h3>
        <h4>Contact-@shubham</h4>
      </div>
    );
  }
}

export default UserClass;
