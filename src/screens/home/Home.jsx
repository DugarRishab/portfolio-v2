import React, { useState, useEffect } from 'react';
import "./Home.css";

const Home = () => {
	return (
		<div className="home">
			<section className="section-1">
				<div className="bg">
					<img
						className="bg-1"
						src="/assets/bg/crystal1.png"
						alt=""
					/>
				</div>
				<div className="subtext">Bridging the gap between</div>
				<div className="heading">
					<div className="line1">
						Design
						<div className="h-bar"></div>&
					</div>
					<div className="line2">Development</div>
				</div>
			</section>
			<section className="section-2">
				<div className="bg">
					<img
						className="bg-1"
						src="/assets/bg/crystal2.png"
						alt=""
					/>
				</div>
				<div className="v-line">
					<div className="line"></div>
					<div className="stop">
						<div className="icon">
							<span className="material-icons">
								waving_hand
							</span>
						</div>
					</div>
				</div>
			</section>
		</div>
	);
}
 
export default Home;