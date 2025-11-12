import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import { useNavigate } from "react-router-dom";

const bull = (
  <Box
    component="span"
    sx={{ display: "inline-block", mx: "1px", transform: "scale(0.8)" }}
  >
    •
  </Box>
);

interface CardsProps {
  amount?: number;
  info?: string;
  desc?: string;
  infolink?: string;
  path?: string;
  icon?: React.ReactNode;
}

const Cards: React.FC<CardsProps> = ({
  amount,
  info,
  desc,
  infolink,
  icon,
  path,
}) => {
  const navigate = useNavigate();

  return (
    <Card>
      <CardContent>
        <div className="fontandicon">
          <Typography variant="h5" component="h2">
            {amount} {icon}
          </Typography>
        </div>
        <div className="descholder">
          <Typography className="carddescpos" color="textSecondary">
            {info}
          </Typography>

          <Typography variant="body2" component="p">
            {desc}
          </Typography>
        </div>
      </CardContent>
      <Divider sx={{ marginTop: "auto" }} />
      <CardActions>
        <Button
          className="linkbutton"
          size="small"
          onClick={() => navigate(`${path}`)}
        >
          {infolink}
        </Button>
      </CardActions>
    </Card>
  );
};

export default Cards;
