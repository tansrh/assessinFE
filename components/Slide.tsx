import React from "react";

interface SlideProps {
	isOpen: boolean;
	onClose: () => void;
	children: React.ReactNode;
}

const Slide: React.FC<SlideProps> = ({ isOpen, onClose, children }) => {
	return (
		<>
		<div className={isOpen ? `inset-0 fixed h-full  z-49 bg-transparent` : ''} onClick={onClose}>
		<div
			className={`fixed top-0 z-50 right-0 h-full bg-white dark:bg-black shadow-2xl transition-transform duration-500 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} w-[70vw] overflow-y-scroll`}
			style={{ boxShadow: isOpen ? 'rgba(0,0,0,0.2) -4px 0px 24px' : 'none' }}
			aria-hidden={!isOpen}
			onClick={(e) => e.stopPropagation()}
		>
			<button
				className="absolute top-4 right-4 text-2xl font-bold text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white focus:outline-none cursor-pointer"
				onClick={onClose}
				aria-label="Close panel"
			>
				&times;
			</button>
			<div className="p-8 pt-16 h-full overflow-y-auto">
				{children}
			</div>
		</div>
		</div>
		</>
	);
};

export default Slide;
