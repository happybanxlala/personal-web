type Props = {
    children?: React.ReactNode;
};

export default function MainContainer({ children }: Props) {
    return (
        <div className="bg-gradient-to-b from-white from-5% via-sky-200 via-30% to-emerald-200 to-90% bg-opacity-50">
            <div className="2xl:container mx-auto px-5 py-5 border">
                {children}
            </div>
        </div>
    );
};
