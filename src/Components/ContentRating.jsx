
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0
    };
  }

  handleLike = () => {
    this.setState((prevState) => ({
      likes: prevState.likes + 1
    }));
  };

  handleDislike = () => {
    this.setState((prevState) => ({
      dislikes: prevState.dislikes + 1
    }));
  };

  render() {
    return (
      <div className="content-rating">
        <p>
          ----add text here----
        </p>
        <button className="like-button" onClick={this.handleLike}>
          likes ({this.state.likes})
        </button>
        <button className="dislike-button" onClick={this.handleDislike}>
          Dislike ({this.state.dislikes})
        </button>
      </div>
    );
  }
}


export default ContentRating;
