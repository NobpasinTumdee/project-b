import { useEffect, useState } from 'react';
import { IoPeopleSharp } from "react-icons/io5";
import { LuPartyPopper } from "react-icons/lu";
import { GrStatusGoodSmall } from "react-icons/gr";


import './NewPage.css';
import { useSocket, type ExcelRow } from '../websocket';

const NewPage = () => {
    const [mode, setMode] = useState('lucky-people');
    const [data, setData] = useState<ExcelRow[]>([]);
    const [isConnected, setIsConnected] = useState<boolean>(false);
    const [headers, setHeaders] = useState<string[]>([]);

    useSocket(setData, setIsConnected);

    useEffect(() => {
        if (data.length > 0) {
            setHeaders(Object.keys(data[0]));
        } else {
            setHeaders([]);
        }
    }, [data]);

    return (
        <>
            <div className="hours-container">
                <h1 className="hours-title">ประกาศรายชื่อผู้โชคดี <LuPartyPopper /></h1>
                <p className="hours-subtitle">ขอแสดงความยินดีกับทุกท่านที่ได้รับรางวัลจากกิจกรรม</p>

                <div className="hours-content">
                    <div className="hours-box-left">
                        <h3>ผู้ร่วมกิจกรรม ณ ปัจจุบัน</h3>
                        <h1 className="hours-subheading"><IoPeopleSharp /> {data.length} </h1>
                        <img
                            src="https://cdn.vectorstock.com/i/1000v/95/87/qr-code-payment-for-product-mock-up-vector-29099587.jpg"
                            alt=""
                        />
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', color: `${isConnected ? 'green' : 'red'}` }}>
                            <GrStatusGoodSmall />
                            <p>{isConnected ? 'Online' : 'Offline'}</p>
                        </div>
                    </div>

                    <div className="hours-box-right">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 className="hours-heading">
                                {mode === 'all-people'
                                    ? 'รายชื่อผู้เข้าร่วมทั้งหมด'
                                    : mode === 'lucky-people'
                                        ? 'ผู้โชคดีล่าสุด'
                                        : 'ของรางวัลทั้งหมด'}
                            </h2>

                            {/* select */}
                            <select
                                name="mode"
                                id="mode"
                                className="hours-select"
                                value={mode}
                                onChange={(e) => setMode(e.target.value)}
                            >
                                <option value="lucky-people">ผู้โชคดีล่าสุด</option>
                                <option value="all-people">ผู้ร่วมกิจกรรมทั้งหมด</option>
                                <option value="reward">รางวัลทั้งหมด</option>
                            </select>
                        </div>

                        <hr />

                        {/* ผู้โชคดีล่าสุด */}
                        {mode === 'lucky-people' && (
                            <div className="hours-avatars-list">
                                {Array.from({ length: 60 }, (_, i) => i).map((gid) => (
                                    <div key={gid} className="hours-avatar-box">
                                        <img
                                            style={{
                                                width: `${gid <= 2 ? '100px' : gid <= 6 ? '80px' : gid <= 9 ? '60px' : '50px'}`,
                                                height: `${gid <= 2 ? '100px' : gid <= 6 ? '80px' : gid <= 9 ? '60px' : '50px'}`,
                                            }}
                                            src={`https://avatars.githubusercontent.com/u/${gid}?s=200`}
                                            alt="profile"
                                            className="profile"
                                        />
                                        {gid <= 2 ? (
                                            <img
                                                src="https://raw.githubusercontent.com/hdpngworld/HPW/main/uploads/65038654434d0-iPhone%2015%20Pro%20Natural%20titanium%20png.png"
                                                alt="iphone"
                                                className="reward"
                                            />
                                        ) :
                                            gid <= 6 ? (
                                                <img
                                                    src="https://cdsassets.apple.com/live/7WUAS350/images/ipad/spring-2024-3.png"
                                                    alt="airpods"
                                                    className="reward"
                                                />
                                            ) : gid <= 9 ? (
                                                <img
                                                    src="https://png.pngtree.com/png-vector/20250321/ourmid/pngtree-wireless-headphone-png-image_15830312.png"
                                                    alt="headphone"
                                                    className="reward"
                                                />
                                            ) : (
                                                <img src="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MXLN3ref_VW_34FR+watch-case-42-aluminum-rosegold-nc-s11_VW_34FR+watch-face-42-aluminum-rosegold-s11_VW_34FR?wid=2000&hei=2000&fmt=png-alpha&.v=UVJuZDErT1V3TUlNcnk2Rnd0N1k2cDNqbENGcEFFTlJVaXJwL2VzdGxEM3hoaFEySTlrZSsrbEhqczIxajV3My8xbCtuVHZDSE15QWNIRjhJS1laOWdtTHNhRmRKQkE2OXJHRVEvRTFWdXRGd1ZOdUM2RkNJOUpIeklzU1JHbVNMUHN2QTFTcUNWV0Rqc080eGxSYWYxL3Zzb3FoQjh0d3dkcDd3eDRqSitDZkRjQkIybGJueTVKZ1JNcEVaL2MyVDNwQTBrN1JRV004T2toRUdZYy8rUQ"
                                                    className="reward"
                                                    alt="apple watch" />
                                            )}
                                        <h3>GID {gid}</h3>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* รางวัลทั้งหมด */}
                        {mode === 'reward' && (
                            <div className="hours-rewards">
                                <div className="hours-reward-items">
                                    <div className="hours-reward-item" style={{ scale: '1.2' }}>
                                        <img
                                            src="https://raw.githubusercontent.com/hdpngworld/HPW/main/uploads/65038654434d0-iPhone%2015%20Pro%20Natural%20titanium%20png.png"
                                            alt="iphone"
                                        />
                                        <h1>รางวัลที่ 1</h1>
                                        <h3>iPhone 15 Pro</h3>
                                    </div>
                                    <div className="hours-reward-item">
                                        <img
                                            src="https://cdsassets.apple.com/live/7WUAS350/images/ipad/spring-2024-3.png"
                                            alt="airpods"
                                        />
                                        <h1>รางวัลที่ 2</h1>
                                        <h3>Ipad 121 Pro Max</h3>
                                    </div>
                                    <div className="hours-reward-item">
                                        <img
                                            src="https://png.pngtree.com/png-vector/20250321/ourmid/pngtree-wireless-headphone-png-image_15830312.png"
                                            alt="headphone"
                                        />
                                        <h1>รางวัลที่ 3</h1>
                                        <h3>Headphone</h3>
                                    </div>
                                    <div className="hours-reward-item">
                                        <img src="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/MXLN3ref_VW_34FR+watch-case-42-aluminum-rosegold-nc-s11_VW_34FR+watch-face-42-aluminum-rosegold-s11_VW_34FR?wid=2000&hei=2000&fmt=png-alpha&.v=UVJuZDErT1V3TUlNcnk2Rnd0N1k2cDNqbENGcEFFTlJVaXJwL2VzdGxEM3hoaFEySTlrZSsrbEhqczIxajV3My8xbCtuVHZDSE15QWNIRjhJS1laOWdtTHNhRmRKQkE2OXJHRVEvRTFWdXRGd1ZOdUM2RkNJOUpIeklzU1JHbVNMUHN2QTFTcUNWV0Rqc080eGxSYWYxL3Zzb3FoQjh0d3dkcDd3eDRqSitDZkRjQkIybGJueTVKZ1JNcEVaL2MyVDNwQTBrN1JRV004T2toRUdZYy8rUQ"
                                            className="reward"
                                            alt="apple watch" />
                                        <h1>รางวัลที่ 4</h1>
                                        <h3>Apple Watch</h3>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* รายชื่อผู้เข้าร่วมทั้งหมด */}
                        {mode === 'all-people' && (
                            <div className="hours-avatars-list">
                                <div className="hours-table">
                                    <thead>
                                        <tr>
                                            {headers.map((header) => (
                                                <th key={header}>{header}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {data.slice().reverse().map((row, rowIndex) => (
                                            <tr key={rowIndex}>
                                                {headers.map((header) => (
                                                    <td key={`${rowIndex}-${header}`}>{row[header]}</td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <p className="hours-footer">
                        ขอขอบคุณทุกท่านที่เข้าร่วมกิจกรรมในครั้งนี้ และหวังว่าจะได้พบกันใหม่ในโอกาสหน้า!
                    </p>
                </div>
            </div>
        </>
    );
};

export default NewPage;
