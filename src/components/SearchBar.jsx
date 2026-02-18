import {
    Box,
    OutlinedInput,
    IconButton,
} from "@mui/material";

import {
    SearchOutlined as SearchIcon,
} from "@mui/icons-material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SearchBar() {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();
    
    const handleSearch = (e) => {
        e.preventDefault();
        if(!query || !query.trim()) return;
        navigate(`/search?q=${encodeURIComponent(query)}`);
    }
    return(
        <Box sx={{display: "flex",width:"100%",mb: 4}}>
            <form onSubmit={handleSearch} style={{display: "flex", width: "100%"}}>
                <OutlinedInput
                    placeholder="Search movie"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    sx={{flexGrow: 1,borderRadius: "30px",color: "var(--text-color)",
                        "& fieldset":{
                            borderColor: "var(--searchbar-color)"
                        },
                    }}
                    endAdornment={<IconButton type="submit" >
                        <SearchIcon sx={{ color: "var(--searchicon-color)"}}/>
                    </IconButton>} />
            </form>
        </Box>
    )
}