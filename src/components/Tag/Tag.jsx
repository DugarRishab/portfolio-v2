import React from "react";
import "./Tag.css";

const Tag = ({ text, color }) => {
	const style = {
		borderColor: color,
		color: color,
	}
	return <div className="tag" style={style}>{text}</div>;
};

export default Tag;
